import { NextRequest, NextResponse } from 'next/server';
import { createOrder } from '@/lib/services/payment';
import { createServerClient } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { plan_id, user_id, coupon_code } = body;
    if (!plan_id || !user_id) {
      return NextResponse.json({ error: 'plan_id and user_id are required' }, { status: 400 });
    }
    const supabase = createServerClient();
    // Fetch plan details
    const { data: plan, error: planError } = await supabase.from('plans').select('*').eq('id', plan_id).single();
    if (planError || !plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
    }
    let discount = 0;
    let coupon_id: string | null = null;
    if (coupon_code) {
      const now = new Date();
      const { data: coupon, error: couponError } = await supabase
        .from('coupons')
        .select('*')
        .eq('code', coupon_code)
        .eq('is_active', true)
        .single();
      const isCouponValid =
        coupon &&
        (!coupon.expires_at || new Date(coupon.expires_at) > now) &&
        (coupon.usage_limit == null || coupon.times_used < coupon.usage_limit);
      if (!isCouponValid) {
        return NextResponse.json({ error: 'Invalid or inactive coupon' }, { status: 400 });
      }
      
      if (coupon.min_order_amount && plan.price < coupon.min_order_amount) {
        return NextResponse.json({ error: 'Order amount too low for this coupon' }, { status: 400 });
      }

      if (coupon.usage_limit_per_customer) {
        const { data: customerCouponUsage, error: usageError } = await supabase
          .from('orders')
          .select('id')
          .eq('customer_id', user_id)
          .eq('coupon_id', coupon.id);
        if (!usageError && customerCouponUsage && customerCouponUsage.length >= coupon.usage_limit_per_customer) {
          return NextResponse.json({ error: 'Coupon usage limit reached for this customer' }, { status: 400 });
        }
      }

      if (coupon.discount_percent) {
        discount += (plan.price * coupon.discount_percent) / 100;
      } else if (coupon.discount_amount) {
        discount += coupon.discount_amount;
      }

      coupon_id = coupon.id;
    }
    const finalAmount = Math.max(0, plan.price - discount);
    // Create order in Razorpay
    const order = await createOrder(finalAmount, `receipt_${user_id}_${plan_id}`, plan.currency_code || 'INR');
    await supabase.from('orders').insert([
      {
        customer_id: user_id,
        plan_id: plan_id,
        amount: finalAmount,
        remark: '',
        order_id: order.id,
        coupon_id,
      }
    ]);
    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      plan: { name: plan.tier },
      razorpay_key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      coupon_id,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create order' }, { status: 500 });
  }
} 