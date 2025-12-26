import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import Order from '@/app/models/Order';
import { getCurrentAdmin } from '@/app/lib/adminAuth';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const admin = await getCurrentAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        const orders = await Order.find({ customer: params.id })
            .sort({ createdAt: -1 })
            .limit(50);

        return NextResponse.json({ orders });
    } catch (error) {
        console.error('Get customer orders error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
