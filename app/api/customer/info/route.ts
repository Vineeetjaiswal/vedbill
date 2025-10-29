import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';

export async function GET(request: NextRequest) {
    const phone = request.nextUrl.searchParams.get('phone');
    const machine_id = request.nextUrl.searchParams.get('machine_id');

    if (!phone || !machine_id) {
        return NextResponse.json({ detail: 'Phone number and Machine ID are required.' }, { status: 400 });
    }

    const supabase = createServerClient();

    // Fetch customer by phone
    const { data: customer, error: customerError } = await supabase
        .from('customer')
        .select('*')
        .eq('phone', phone)
        .single();

    if (customerError || !customer) {
        return NextResponse.json({ detail: 'Customer not found.' }, { status: 404 });
    }

    // Fetch latest subscription (with plan details)
    const { data: subscriptions, error: subError } = await supabase
        .from('subscription')
        .select('*, plan:plan_id(*)')
        .eq('customer_id', customer.id)
        .order('end_date', { ascending: false })
        .limit(1);

    let subscription = subscriptions && subscriptions.length > 0 ? subscriptions[0] : null;

    // If subscription exists and is expired, mark as inactive
    if (subscription && subscription.end_date && new Date(subscription.end_date) < new Date()) {
        if (subscription.is_active) {
            await supabase
                .from('subscription')
                .update({ is_active: false })
                .eq('id', subscription.id);
            subscription.is_active = false;
        }
    }

    const subscription_data = subscription ? {
        plan_id: subscription.plan_id,
        tier: subscription.plan?.tier,
        device_type: subscription.plan?.device_type,
        duration: subscription.plan?.duration,
        price: Number(subscription.plan?.price) || 0,
        device_limit: subscription.plan?.device_limit,
        start_date: subscription.start_date,
        end_date: subscription.end_date,
        is_active: subscription.is_active,
    } : null;

    const machine_ids = Array.isArray(customer.machine_ids) ? customer.machine_ids : [];
    const force_logout = !machine_ids.includes(machine_id);

    return NextResponse.json({
        customer_id: customer.id,
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
        passcode: customer.passcode,
        subscription: subscription_data,
        force_logout,
    });
} 