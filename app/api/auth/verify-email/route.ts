import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import User from '@/app/models/User';
import { sendWelcomeEmail } from '@/app/lib/email';

export async function POST(request: NextRequest) {
    try {
        const { token } = await request.json();

        if (!token) {
            return NextResponse.json({ error: 'Verification token required' }, { status: 400 });
        }

        await dbConnect();

        const user = await User.findOne({
            verificationToken: token,
            verificationExpires: { $gt: Date.now() },
        }).select('+verificationToken +verificationExpires');

        if (!user) {
            return NextResponse.json(
                { error: 'Invalid or expired verification token' },
                { status: 400 }
            );
        }

        // Mark user as verified
        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationExpires = undefined;
        await user.save();

        // Send welcome email (don't wait)
        sendWelcomeEmail(user.email, user.name).catch(err =>
            console.error('Failed to send welcome email:', err)
        );

        return NextResponse.json({
            success: true,
            message: 'Email verified successfully! You can now access all features.',
        });
    } catch (error) {
        console.error('Verification error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
