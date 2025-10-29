import { createServerClient } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phone, os, architecture, version } = body;

    // Validate required fields
    if (!phone || !os || !architecture || !version) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check daily download limit (max 5 per day per phone)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const supabase = createServerClient()
    
    const { count, error: countError } = await supabase
      .from('downloads')
      .select('*', { count: 'exact', head: true })
      .eq('phone', phone)
      .gte('created_at', today.toISOString());

    if (countError) {
      console.error('Count error:', countError);
      return NextResponse.json(
        { error: 'Failed to check download limit' },
        { status: 500 }
      );
    }

    if (count && count >= 5) {
      return NextResponse.json(
        { error: 'Daily download limit reached (5 downloads per day)' },
        { status: 429 }
      );
    }

    // Insert download record
    const { data, error } = await supabase
      .from('downloads')
      .insert({
        phone,
        os,
        architecture,
        version,
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to track download' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 