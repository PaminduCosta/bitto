import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import Product from '@/app/models/Product';
import { getCurrentAdmin } from '@/app/lib/adminAuth';

// GET all products
export async function GET(request: NextRequest) {
    try {
        const admin = await getCurrentAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '20');
        const search = searchParams.get('search') || '';
        const category = searchParams.get('category');
        const status = searchParams.get('status');

        const query: any = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { sku: { $regex: search, $options: 'i' } },
            ];
        }

        if (category) {
            query.category = category;
        }

        if (status === 'active') {
            query.isActive = true;
        } else if (status === 'inactive') {
            query.isActive = false;
        } else if (status === 'low-stock') {
            query.$expr = { $lte: ['$stock', '$lowStockThreshold'] };
        }

        const skip = (page - 1) * limit;

        const [dbProducts, total] = await Promise.all([
            Product.find(query)
                .populate('category', 'name')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Product.countDocuments(query),
        ]);

        // Merge with static data
        const { getStaticProduct } = await import('@/app/data/products');
        const products = dbProducts.map((p: any) => {
            const staticData = getStaticProduct(p.slug);
            return {
                ...staticData,
                ...p,
                id: p._id,
            };
        });

        return NextResponse.json({
            products,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error('Get products error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// POST create product
export async function POST(request: NextRequest) {
    try {
        const admin = await getCurrentAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const data = await request.json();

        await dbConnect();

        const product = await Product.create(data);

        return NextResponse.json({ success: true, product });
    } catch (error: any) {
        console.error('Create product error:', error);
        if (error.code === 11000) {
            return NextResponse.json({ error: 'SKU or slug already exists' }, { status: 400 });
        }
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
