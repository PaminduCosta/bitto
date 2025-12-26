import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import AdminUser from '@/app/models/AdminUser';
import { getCurrentAdmin } from '@/app/lib/adminAuth';
import bcrypt from 'bcryptjs';

// GET all admin users
export async function GET(request: NextRequest) {
    try {
        const currentAdmin = await getCurrentAdmin();
        if (!currentAdmin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        const admins = await AdminUser.find().select('-password').sort({ createdAt: -1 });

        return NextResponse.json({ admins });
    } catch (error) {
        console.error('Get admins error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// POST create new admin
export async function POST(request: NextRequest) {
    try {
        const currentAdmin = await getCurrentAdmin();
        if (!currentAdmin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { name, email, password, role } = await request.json();

        await dbConnect();

        // Check if admin already exists
        const existingAdmin = await AdminUser.findOne({ email });
        if (existingAdmin) {
            return NextResponse.json({ error: 'Admin with this email already exists' }, { status: 400 });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create admin
        const admin = await AdminUser.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'admin',
            isActive: true,
        });

        const adminResponse = admin.toObject();
        delete adminResponse.password;

        return NextResponse.json({ admin: adminResponse }, { status: 201 });
    } catch (error) {
        console.error('Create admin error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
