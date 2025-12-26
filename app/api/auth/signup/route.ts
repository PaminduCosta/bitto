import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import User from '@/app/models/User';
import bcrypt from 'bcryptjs';
import { generateToken, setAuthCookie } from '@/app/lib/jwt';
import crypto from 'crypto';
import { sendVerificationEmail } from '@/app/lib/email';

export async function POST(request: NextRequest) {
    try {
        await dbConnect();

        const { name, email, password, address } = await request.json();

        if (!name || !email || !password) {
            return NextResponse.json(
                { error: 'Please provide all required fields' },
                { status: 400 }
            );
        }

        // Validate address if provided
        if (address) {
            const requiredAddressFields = ['street', 'city', 'state', 'postalCode', 'country', 'phone'];
            const missingFields = requiredAddressFields.filter(field => !address[field]);
            if (missingFields.length > 0) {
                return NextResponse.json(
                    { error: `Missing address fields: ${missingFields.join(', ')}` },
                    { status: 400 }
                );
            }
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { error: 'User already exists' },
                { status: 400 }
            );
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Generate verification token
        const verificationToken = crypto.randomBytes(32).toString('hex');
        const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

        // Create user with address
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            addresses: address ? [address] : [],
            needsAddress: !address,
            isVerified: false,
            verificationToken,
            verificationExpires,
        });

        // Send verification email (don't wait for it)
        sendVerificationEmail(email, name, verificationToken).catch(err =>
            console.error('Failed to send verification email:', err)
        );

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
            message: 'Account created! Please check your email to verify your account.',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isVerified: user.isVerified,
            },
        });
    } catch (error) {
        console.error('Signup error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
