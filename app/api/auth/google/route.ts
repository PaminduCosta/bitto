import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import User from '@/app/models/User';
import { generateToken, setAuthCookie } from '@/app/lib/jwt';
import { OAuth2Client } from 'google-auth-library';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function POST(request: NextRequest) {
    try {
        const { credential } = await request.json();

        if (!credential) {
            return NextResponse.json({ error: 'Google credential required' }, { status: 400 });
        }

        // Verify Google token
        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();

        if (!payload || !payload.email) {
            return NextResponse.json({ error: 'Invalid Google token' }, { status: 400 });
        }

        await dbConnect();

        // Check if user exists
        let user = await User.findOne({ email: payload.email });

        if (!user) {
            // Create new user from Google
            user = await User.create({
                email: payload.email,
                name: payload.name || payload.email.split('@')[0],
                password: Math.random().toString(36), // Random password (won't be used)
                isVerified: true, // Google emails are already verified
                needsAddress: true, // Google doesn't provide address
                addresses: [],
            });
        } else {
            // User exists, just log them in
            // If they don't have an address, flag them
            if (!user.addresses || user.addresses.length === 0) {
                user.needsAddress = true;
                await user.save();
            }
        }

        // Generate JWT token
        const token = await generateToken({
            userId: user._id.toString(),
            email: user.email,
            role: user.role,
        });

        // Set HTTP-only cookie
        setAuthCookie(token);

        return NextResponse.json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isVerified: user.isVerified,
                needsAddress: user.needsAddress,
            },
        });
    } catch (error) {
        console.error('Google auth error:', error);
        return NextResponse.json({ error: 'Google authentication failed' }, { status: 500 });
    }
}
