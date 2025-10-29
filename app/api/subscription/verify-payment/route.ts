import { NextRequest, NextResponse } from 'next/server';
import { verifyPaymentSignature } from '@/lib/services/payment';
import { createServerClient } from '@/lib/supabase';
import { parseDuration } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, plan_id, user } = body;
    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !plan_id || !user?.id) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    // Verify payment signature
    const isValid = verifyPaymentSignature({
      orderId: razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 });
    }
    // Optionally, create a subscription record
    const supabase = createServerClient();
    // Fetch plan duration
    const { data: plan, error: planError } = await supabase.from('plans').select('*').eq('id', plan_id).single();
    if (planError || !plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
    }
    const start_date = new Date();
    let end_date = new Date(start_date);

    if (plan.duration) {
      const days = parseDuration(plan.duration);
      if (days && !isNaN(days)) {
        end_date.setDate(end_date.getDate() + days);
      } else {
        // Default to 1 year if duration is not set or unrecognized
        end_date.setFullYear(end_date.getFullYear() + 1);
      }
    } else {
      // Default to 1 year if duration is not set
      end_date.setFullYear(end_date.getFullYear() + 1);
    }
    // Deactivate all existing active subscriptions for this user
    await supabase
      .from('subscription')
      .update({ is_active: false })
      .eq('customer_id', user.id)
      .eq('is_active', true);
    const { data: subData, error: subError } = await supabase.from('subscription').insert([
      {
        start_date: start_date.toISOString(),
        end_date: end_date.toISOString(),
        is_active: true,
        customer_id: user.id,
        plan_id: plan_id,
      },
    ]).select('id').single();
    if (subError) {
      await supabase.from('orders').update({ status: 'failed', remark: subError.message }).eq('order_id', razorpay_order_id);
      return NextResponse.json({ error: subError.message }, { status: 500 });
    }
    // Update order status and link subscription
    await supabase.from('orders').update({ status: 'paid', subscription_id: subData.id }).eq('order_id', razorpay_order_id);
    // Fetch the order to get the coupon_id actually used
    const { data: order, error: orderError } = await supabase.from('orders').select('coupon_id').eq('order_id', razorpay_order_id).single();
    if (order && order.coupon_id) {
      const coupon_id = order.coupon_id;
      const { data: coupon } = await supabase.from('coupons').select('times_used, is_active').eq('id', coupon_id).single();
      if (coupon && coupon.is_active) {
        await supabase.from('coupons').update({ times_used: (coupon.times_used || 0) + 1 }).eq('id', coupon_id);
      }
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Error verifying payment:", err);
    return NextResponse.json({ error: err.message || 'Failed to verify payment' }, { status: 500 });
  }
} 