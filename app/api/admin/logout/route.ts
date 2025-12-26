import { NextResponse } from 'next/server';
import { removeAdminAuthCookie } from '@/app/lib/adminAuth';

export async function POST() {
    removeAdminAuthCookie();
    return NextResponse.json({ success: true });
}
