import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import AdminUser from '@/app/models/AdminUser';
import bcrypt from 'bcryptjs';
import { generateAdminToken, setAdminAuthCookie } from '@/app/lib/adminAuth';

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
        }

        await dbConnect();

        const admin = await AdminUser.findOne({ email, isActive: true }).select('+password');

        if (!admin) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        // Update last login
        admin.lastLogin = new Date();
        await admin.save();

        // Generate admin JWT
        const token = await generateAdminToken({
            adminId: admin._id.toString(),
            email: admin.email,
            role: admin.role,
            name: admin.name,
        });

        // Set admin cookie
        setAdminAuthCookie(token);

        return NextResponse.json({
            success: true,
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role,
            },
        });
    } catch (error) {
        console.error('Admin login error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
