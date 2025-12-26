import { NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import User from '@/app/models/User';
import { getCurrentAdmin } from '@/app/lib/adminAuth';

export async function GET() {
    try {
        const admin = await getCurrentAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const customers = await User.find({ role: { $ne: 'admin' } })
            .select('name email createdAt')
            .sort({ createdAt: -1 })
            .limit(100);

        return NextResponse.json({ customers });
    } catch (error) {
        console.error('Get customers error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
