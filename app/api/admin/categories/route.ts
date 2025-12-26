import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import Category from '@/app/models/Category';
import { getCurrentAdmin } from '@/app/lib/adminAuth';

// GET all categories
export async function GET() {
    try {
        await dbConnect();
        const categories = await Category.find().sort({ name: 1 });
        return NextResponse.json({ categories });
    } catch (error) {
        console.error('Get categories error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// POST create category
export async function POST(request: NextRequest) {
    try {
        const admin = await getCurrentAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const data = await request.json();
        await dbConnect();

        const category = await Category.create(data);
        return NextResponse.json({ success: true, category });
    } catch (error: any) {
        console.error('Create category error:', error);
        if (error.code === 11000) {
            return NextResponse.json({ error: 'Category already exists' }, { status: 400 });
        }
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
