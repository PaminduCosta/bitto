import { NextRequest, NextResponse } from 'next/server';
import connect from '@/app/lib/mongodb';
import User from '@/app/models/User';
import { getCurrentUser } from '@/app/lib/jwt';

// GET all addresses
export async function GET() {
    try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        await connect();
        const user = await User.findById(currentUser.userId);

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ addresses: user.addresses || [] });
    } catch (error) {
        console.error('Error fetching addresses:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// POST new address
export async function POST(request: NextRequest) {
    try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        const addressData = await request.json();

        // Validate required fields
        const requiredFields = ['fullName', 'street', 'city', 'state', 'postalCode', 'country', 'phone'];
        const missingFields = requiredFields.filter(field => !addressData[field]);
        if (missingFields.length > 0) {
            return NextResponse.json(
                { error: `Missing fields: ${missingFields.join(', ')}` },
                { status: 400 }
            );
        }

        await connect();
        const user = await User.findById(currentUser.userId);

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // If this is set as default, unset other default addresses of the same type
        if (addressData.isDefault) {
            user.addresses.forEach((addr: any) => {
                if (addr.type === addressData.type) {
                    addr.isDefault = false;
                }
            });
        }

        user.addresses.push(addressData);
        await user.save();

        return NextResponse.json({ success: true, address: user.addresses[user.addresses.length - 1] });
    } catch (error) {
        console.error('Error adding address:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// PUT update address
export async function PUT(request: NextRequest) {
    try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const addressId = searchParams.get('id');

        if (!addressId) {
            return NextResponse.json({ error: 'Address ID required' }, { status: 400 });
        }

        const addressData = await request.json();

        await connect();
        const user = await User.findById(currentUser.userId);

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const addressIndex = user.addresses.findIndex((addr: any) => addr._id.toString() === addressId);

        if (addressIndex === -1) {
            return NextResponse.json({ error: 'Address not found' }, { status: 404 });
        }

        // If setting as default, unset other defaults of same type
        if (addressData.isDefault) {
            user.addresses.forEach((addr: any, index: number) => {
                if (addr.type === addressData.type && index !== addressIndex) {
                    addr.isDefault = false;
                }
            });
        }

        user.addresses[addressIndex] = { ...user.addresses[addressIndex], ...addressData };
        await user.save();

        return NextResponse.json({ success: true, address: user.addresses[addressIndex] });
    } catch (error) {
        console.error('Error updating address:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// DELETE address
export async function DELETE(request: NextRequest) {
    try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const addressId = searchParams.get('id');

        if (!addressId) {
            return NextResponse.json({ error: 'Address ID required' }, { status: 400 });
        }

        await connect();
        const user = await User.findById(currentUser.userId);

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        user.addresses = user.addresses.filter((addr: any) => addr._id.toString() !== addressId);
        await user.save();

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting address:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
