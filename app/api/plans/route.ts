import { createServerClient } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';
import { tierFeatures } from '@/lib/data';

export async function GET(request: NextRequest) {
  const country_code = request.nextUrl.searchParams.get("country_code") ?? request.headers.get("x-vercel-ip-country") ?? 'IN';

  // Fetch plans from Supabase
  const supabase = createServerClient();
  const { data: plans, error } = await supabase
    .from('plans')
    .select('*')
    .eq('country_code', country_code);
  if (error || !plans) {
    return NextResponse.json({ error: 'Failed to fetch subscription plans' }, { status: 500 });
  }

  // Fetch all countries from plans table
  const { data: allCountries, error: countryError } = await supabase
    .from('plans')
    .select('country_code, country_name, currency_code, currency_symbol');
  if (countryError || !allCountries) {
    return NextResponse.json({ error: 'Failed to fetch countries' }, { status: 500 });
  }

  // Deduplicate countries by country_code
  const seen = new Set();
  const countries = allCountries.filter((c) => {
    if (!c.country_code || seen.has(c.country_code)) return false;
    seen.add(c.country_code);
    return true;
  });

  return NextResponse.json({
    plans,
    countries,
    features: tierFeatures,
  });
}
