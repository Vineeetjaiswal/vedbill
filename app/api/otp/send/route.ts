import { NextRequest, NextResponse } from 'next/server';
import { getSMSService } from '@/lib/services/sms-service';
import { handleApiError } from '@/lib/api';
import { createServerClient } from '@/lib/supabase';

function generateOTP(length = 6) {
    return Math.floor(Math.pow(10, length - 1) + Math.random() * 9 * Math.pow(10, length - 1)).toString();
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { phone, otp } = body;
        if (!phone) {
            return NextResponse.json({ detail: 'Missing phone' }, { status: 400 });
        }
        const otpToSend = generateOTP(6);
        const smsService = getSMSService();
        const result = await smsService.sendOTP(phone, otpToSend);
        if (result.success) {
            console.log("otp", otpToSend)
            const session_id = result.messageId;
            try {
                const supabase = createServerClient();
                await supabase
                    .from('otp_codes')
                    .insert({ phone, otp: otpToSend, session_id });
            } catch { }
            return NextResponse.json({ success: true, session_id});
        } else {
            return handleApiError(new Error(result.error), 400, 'Failed to send OTP')
        }
    } catch (err: any) {
        return handleApiError(err, 500, 'Failed to send OTP')
    }
} 