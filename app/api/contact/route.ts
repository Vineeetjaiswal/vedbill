import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { first_name, last_name, email, phone, language, message, type = "contact" } = body;
    if (!first_name || !phone || !message) {
      return NextResponse.json({ error: 'First name, phone and message are required.' }, { status: 400 });
    }
    const supabase = createServerClient();
    
    // Check submissions for this phone today (UTC)
    const startOfDay = new Date();
    startOfDay.setUTCHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setUTCHours(23, 59, 59, 999);
    const { count, error: countError } = await supabase
      .from('contact_form')
      .select('id', { count: 'exact', head: true })
      .eq('phone', phone)
      .gte('created_at', startOfDay.toISOString())
      .lte('created_at', endOfDay.toISOString());
    if (countError) {
      return NextResponse.json({ error: countError.message }, { status: 500 });
    }
    if ((count ?? 0) >= 3) {
      return NextResponse.json({ error: 'Daily contact form limit reached. Please try again tomorrow.' }, { status: 429 });
    }
    const { error } = await supabase.from('contact_form').insert([
      { first_name, last_name, email, phone, language, message, type }
    ]);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to submit contact form.' }, { status: 500 });
  }
} 
