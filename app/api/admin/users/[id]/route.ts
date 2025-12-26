import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import AdminUser from '@/app/models/AdminUser';
import { getCurrentAdmin } from '@/app/lib/adminAuth';
import bcrypt from 'bcryptjs';

// PUT update admin
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const currentAdmin = await getCurrentAdmin();
        if (!currentAdmin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { name, email, password, role, isActive } = await request.json();

        await dbConnect();

        const updateData: any = { name, email, role, isActive };

        // Only update password if provided
        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }

        const admin = await AdminUser.findByIdAndUpdate(
            params.id,
            updateData,
            { new: true }
        ).select('-password');

        if (!admin) {
            return NextResponse.json({ error: 'Admin not found' }, { status: 404 });
        }

        return NextResponse.json({ admin });
    } catch (error) {
        console.error('Update admin error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// DELETE admin
export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const currentAdmin = await getCurrentAdmin();
        if (!currentAdmin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Prevent deleting yourself using adminId from token
        if (currentAdmin.adminId === params.id) {
            return NextResponse.json({ error: 'Cannot delete your own account' }, { status: 400 });
        }

        await dbConnect();

        const admin = await AdminUser.findByIdAndDelete(params.id);

        if (!admin) {
            return NextResponse.json({ error: 'Admin not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Delete admin error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
