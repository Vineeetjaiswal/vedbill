import { NextRequest, NextResponse } from 'next/server';
import { getSMSService } from '@/lib/services/sms-service';
import { createServerClient } from '@/lib/supabase';
import { parseDuration } from '@/lib/utils';
import { handleApiError } from '@/lib/api';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      session_id,
      otp,
      phone,
      name,
      email,
      force_replace = false,
    } = body;
    let machine_id = body.machine_id;

    // Validate required fields
    if (!session_id || !otp || !phone || !machine_id) {
      return NextResponse.json({ detail: 'Phone, OTP, Machine ID, and Session ID are required.' }, { status: 400 });
    }

    // Verify OTP
    const smsService = getSMSService();
    const result = await smsService.verifyOTP(session_id, otp);
    if (!result.success) {
      return NextResponse.json({ detail: result.error || 'Invalid OTP' }, { status: 400 });
    }

    const supabase = createServerClient();

    await supabase
      .from('otp_codes')
      .delete()
      .eq('session_id', session_id)
      .eq('otp', otp);

    // Find customer by phone
    let { data: customer } = await supabase
      .from('customer')
      .select('*')
      .eq('phone', phone)
      .single();
    let new_user = false;

    // Create customer if not found
    if (!customer) {
      const { data: newCustomer, error: createError } = await supabase
        .from('customer')
        .insert([{ name, phone, email, machine_ids: [machine_id] }])
        .select()
        .single();
      if (createError || !newCustomer) {
        return NextResponse.json({ detail: createError?.message || 'Failed to create customer' }, { status: 500 });
      }
      customer = newCustomer;
      new_user = true;
    } else {
      // Update name/email if changed
      const updates: any = {};
      if (name && customer.name !== name) updates.name = name;
      if (email && customer.email !== email) updates.email = email;
      if (Object.keys(updates).length > 0) {
        const { data: updated, error: updateError } = await supabase
          .from('customer')
          .update(updates)
          .eq('id', customer.id)
          .select()
          .single();
        if (!updateError && updated) customer = updated;
      }
    }

    // Assign free trial if new user
    if (new_user) {
      const { data: trialPlans, error: planError } = await supabase
        .from('plans')
        .select('*')
        .ilike('tier', '%free%')
        .eq('price', 0);
      const trialPlan = trialPlans && trialPlans.length > 0 ? trialPlans[0] : null;
      if (!trialPlan) {
        return NextResponse.json({ detail: 'Trial plan not configured' }, { status: 500 });
      }
      // Check for existing trial subscription
      const { data: existingTrial } = await supabase
        .from('subscription')
        .select('*')
        .eq('customer_id', customer.id)
        .eq('plan_id', trialPlan.id)
        .maybeSingle();
      if (!existingTrial) {
        // Deactivate all existing active subscriptions for this user
        await supabase
          .from('subscription')
          .update({ is_active: false })
          .eq('customer_id', customer.id)
          .eq('is_active', true);
        // Calculate trial end date
        const days = parseDuration(trialPlan.duration) || 7;
        const start_date = new Date();
        const end_date = new Date();
        end_date.setDate(start_date.getDate() + days);
        const { error: subInsertError } = await supabase.from('subscription').insert([
          {
            customer_id: customer.id,
            plan_id: trialPlan.id,
            start_date: start_date.toISOString(),
            end_date: end_date.toISOString(),
            is_active: true,
          },
        ]);
        if (subInsertError) {
          return handleApiError(new Error(subInsertError.message), 500, 'Failed to create trial subscription')
        }
      }
    }

    // Get latest active subscription
    const { data: subscriptions } = await supabase
      .from('subscription')
      .select('*, plan:plan_id(*)')
      .eq('customer_id', customer.id)
      // .eq('is_active', true)
      .order('end_date', { ascending: false });

    const subscription = subscriptions && subscriptions.length > 0 ? subscriptions[0] : null;
    const allowed_devices = subscription?.plan?.device_limit || 1;
    const plan_id = subscription.plan.plan_id;
    let machine_ids = Array.isArray(customer.machine_ids) ? [...customer.machine_ids] : [];

    // Normalize machine_id (add platform if missing)
    let [rawId, platform] = machine_id.includes(":") ? machine_id.split(":") : [machine_id, undefined];

    if (!platform) {
      const ua = request.headers.get("user-agent") || "";
      if (/electron/i.test(ua)) platform = "desktop";
      else if (/android|iphone|ipad|ipod/i.test(ua)) platform = "mobile";
      else if (/windows|macintosh|linux/i.test(ua)) platform = "web";
      else platform = "web";
    }

    machine_id = `${rawId}:${platform}`;

    // Clean legacy machine_ids
    const legacyIndex = machine_ids.findIndex(id => id === rawId);
    if (legacyIndex !== -1) {
      machine_ids[legacyIndex] = machine_id;
      await supabase.from("customer").update({ machine_ids }).eq("id", customer.id);
    }

    // Platform restrictions
    const allowedPlatforms = plan_id.includes("DesktopOnly") ? ["desktop"]
      : plan_id.includes("MobileOnly") ? ["mobile"]
        : ["desktop", "mobile", "web"];

    if (!allowedPlatforms.includes(platform)) {
      return NextResponse.json({
        detail: `Your current plan does not support logging in from a ${platform} device.`,
        force_logout: true,
        can_replace: false,
      }, { status: 403 });
    }

    // Register or replace device
    if (!machine_ids.includes(machine_id)) {
      if (machine_ids.length >= allowed_devices) {
        if (force_replace) {
          const indexToReplace = machine_ids.findIndex(id => id.endsWith(`:${platform}`));
          if (indexToReplace !== -1) {
            machine_ids.splice(indexToReplace, 1);
            machine_ids.push(machine_id);
          } else {
            return NextResponse.json({
              detail: `No replaceable ${platform} device found. Please logout another device manually.`,
              force_logout: true,
              can_replace: false,
            }, { status: 403 });
          }
        } else {
          return NextResponse.json({
            detail: `Device limit exceeded. Plan allows ${allowed_devices} device(s).`,
            force_logout: true,
            can_replace: true,
          }, { status: 403 });
        }
      } else {
        machine_ids.push(machine_id);
      }

      await supabase.from("customer").update({ machine_ids }).eq("id", customer.id);
    }

    // Success response
    return NextResponse.json({
      detail: 'OTP Verified',
      customer_id: customer.id,
      phone: customer.phone,
      name: customer.name,
      email: customer.email,
      machine_id,
      new_user,
      force_logout: false,
    });
  } catch (err: any) {
    return handleApiError(err, 500, 'Failed to verify OTP')
  }
}
