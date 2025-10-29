import { createServerClient } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    try {
        const id = request.nextUrl.searchParams.get("id");
        if (!id) {
            return NextResponse.json({ error: 'Customer id is required' }, { status: 400 });
        }
        const supabase = createServerClient();

        const { data: customers, error } = await supabase
            .from('customer')
            .select('*')
            .eq('id', id)
            .order('updated_at', { ascending: false });
        
        if (error || !customers || customers.length === 0) {
            return NextResponse.json({ error: 'Failed to fetch customer' }, { status: 500 });
        }

        // Return the most recently updated customer
        return NextResponse.json(customers[0]);
    } catch (err: any) {
        return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const supabase = createServerClient();
        const body = await request.json();
        const { name, phone, email, machine_ids } = body;
        if (!phone) {
            return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
        }

        // Try to insert, but only if a customer with this phone does not already exist
        // This uses upsert with unique constraint on phone, or you can use a single insert and catch the duplicate error
        const { data, error } = await supabase
            .from('customer')
            .insert([
                { name, phone, email, machine_ids: machine_ids || [] }
            ])
            .select();

        if (error) {
            // Check for duplicate error (Postgres unique violation)
            if (
                error.code === '23505' || // Postgres unique violation
                (error.message && error.message.toLowerCase().includes('duplicate'))
            ) {
                return NextResponse.json({ error: 'Customer with this phone already exists' }, { status: 409 });
            }
            return NextResponse.json({ error: error.message }, { status: 500 });
        }
        return NextResponse.json(data[0], { status: 201 });
    } catch (err: any) {
        return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
    }
}

// export async function PUT(request: Request) {
//     try {
//         const supabase = createServerClient();
//         const body = await request.json();
//         const { id, name, phone, email, machine_ids } = body;
//         if (!id) {
//             return NextResponse.json({ error: 'Customer id is required' }, { status: 400 });
//         }
//         const { data, error } = await supabase.from('customer').update({
//             ...(name !== undefined && { name }),
//             ...(phone !== undefined && { phone }),
//             ...(email !== undefined && { email }),
//             ...(machine_ids !== undefined && { machine_ids })
//         }).eq('id', id).select();
//         if (error) {
//             return NextResponse.json({ error: error.message }, { status: 500 });
//         }
//         return NextResponse.json(data[0] || {}, { status: 200 });
//     } catch (err: any) {
//         return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
//     }
// }

// export async function DELETE(request: NextRequest) {
//     try {
//         const supabase = createServerClient();
//         const searchParams = request.nextUrl.searchParams
//         const id = searchParams.get("id")

//         if (!id) {
//             return NextResponse.json({ error: 'Customer id is required' }, { status: 400 });
//         }
//         const { error } = await supabase.from('customer').delete().eq('id', id);
//         if (error) {
//             return NextResponse.json({ error: error.message }, { status: 500 });
//         }
//         return NextResponse.json({ message: 'Customer deleted' }, { status: 200 });
//     } catch (err: any) {
//         return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
//     }
// }