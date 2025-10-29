import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

// export async function GET(request: NextRequest) {
//   const phone = request.nextUrl.searchParams.get('phone')
//   const machine_id = request.nextUrl.searchParams.get('machine_id')

//   if (!phone || !machine_id) {
//     return NextResponse.json(
//       { detail: 'Phone number and Machine ID are required.' },
//       { status: 400 }
//     )
//   }

//   const supabase = createServerClient()

//   const { data: customer, error: customerError } = await supabase
//     .from('customer')
//     .select('*')
//     .eq('phone', phone)
//     .single()

//   if (customerError || !customer) {
//     return NextResponse.json({ detail: 'Customer not found.' }, { status: 404 })
//   }

//   const machine_ids = Array.isArray(customer.machine_ids) ? customer.machine_ids : []
//   const force_logout = !machine_ids.includes(machine_id)

//   return NextResponse.json({
//     customer_id: customer.id,
//     name: customer.name,
//     phone: customer.phone,
//     passcode: customer.passcode,
//     force_logout
//   })
// }

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { phone, old_passcode, new_passcode, machine_id } = body

  if (!phone || typeof new_passcode !== "string" || !machine_id) {
    return NextResponse.json(
      { detail: 'Phone, new passcode, and device ID are required.' },
      { status: 400 }
    )
  }

  const supabase = createServerClient()

  const { data: customer, error: fetchError } = await supabase
    .from('customer')
    .select('*')
    .eq('phone', phone)
    .single()

  if (fetchError || !customer) {
    return NextResponse.json({ detail: 'Customer not found.' }, { status: 404 })
  }

  const allowedMachines = Array.isArray(customer.machine_ids) ? customer.machine_ids : []
  if (!allowedMachines.includes(machine_id)) {
    return NextResponse.json({ detail: 'Unauthorized device.' }, { status: 403 })
  }

  const alreadyHasPasscode = typeof customer.passcode === "string" && customer.passcode.trim() !== ""

  if (alreadyHasPasscode) {
    if (!old_passcode) {
      return NextResponse.json({ detail: 'Old passcode is required.' }, { status: 401 })
    }

    if (customer.passcode !== old_passcode) {
      return NextResponse.json({ detail: 'Old passcode is incorrect.' }, { status: 401 })
    }
  }

  const sanitizedNewPasscode = new_passcode.trim() === "" ? null : new_passcode.trim()

  const { data: updated, error: updateError } = await supabase
    .from('customer')
    .update({ passcode: sanitizedNewPasscode })
    .eq('phone', phone)
    .select()
    .single()

  if (updateError || !updated) {
    return NextResponse.json({ detail: 'Failed to update passcode.' }, { status: 500 })
  }

  return NextResponse.json({
    success: true,
    customer_id: updated.id,
    is_new: !alreadyHasPasscode,
    passcode_disabled: sanitizedNewPasscode === null
  })
}