import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import Order from '@/app/models/Order';
import { getCurrentAdmin } from '@/app/lib/adminAuth';
import { sendOrderStatusEmail } from '@/app/lib/emailNotifications';

// GET single order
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

        const order = await Order.findById(params.id)
            .populate('customer', 'name email')
            .populate('items.product', 'name images');

        if (!order) {
            return NextResponse.json({ error: 'Order not found' }, { status: 404 });
        }

        return NextResponse.json({ order });
    } catch (error) {
        console.error('Get order error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// PUT update order (status, tracking, etc.)
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const admin = await getCurrentAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const updateData = await request.json();

        await dbConnect();

        const order = await Order.findByIdAndUpdate(
            params.id,
            updateData,
            { new: true }
        ).populate('customer', 'name email');

        if (!order) {
            return NextResponse.json({ error: 'Order not found' }, { status: 404 });
        }

        // Send email notification if status changed
        if (updateData.status) {
            try {
                await sendOrderStatusEmail(order, updateData.status);
            } catch (error) {
                console.error('Email notification failed:', error);
                // Don't fail the request if email fails
            }
        }

        return NextResponse.json({ order });
    } catch (error) {
        console.error('Update order error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
