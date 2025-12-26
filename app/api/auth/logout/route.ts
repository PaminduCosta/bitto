import { NextResponse } from 'next/server';
import { removeAuthCookie } from '@/app/lib/jwt';

export async function POST() {
    removeAuthCookie();
    return NextResponse.json({ success: true, message: 'Logged out successfully' });
}
