import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import AdminUser from '@/app/models/AdminUser';
import bcrypt from 'bcryptjs';

// Temporary setup endpoint - REMOVE IN PRODUCTION
export async function POST(request: NextRequest) {
    try {
        await dbConnect();

        const adminData = {
            name: 'Admin User',
            email: 'admin-paminducostabinance@gmail.com',
            password: 'admin123',
            role: 'admin',
            isActive: true,
        };

        // Check if admin exists
        const existing = await AdminUser.findOne({ email: adminData.email });

        if (existing) {
            // Update password
            const hashedPassword = await bcrypt.hash(adminData.password, 10);
            existing.password = hashedPassword;
            await existing.save();

            return NextResponse.json({
                message: 'Admin password updated',
                email: adminData.email
            });
        }

        // Create new admin
        const hashedPassword = await bcrypt.hash(adminData.password, 10);
        const admin = await AdminUser.create({
            ...adminData,
            password: hashedPassword,
        });

        return NextResponse.json({
            message: 'Admin user created successfully',
            email: admin.email,
            note: 'You can now login at /admin-login'
        });

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
