import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const SECRET_KEY = new TextEncoder().encode(
    process.env.JWT_SECRET || 'your-secret-key-change-this-in-production'
);

export interface JWTPayload {
    userId: string;
    email: string;
    role: string;
}

// Generate JWT token
export async function generateToken(payload: JWTPayload): Promise<string> {
    const token = await new SignJWT({ ...payload })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d') // Token expires in 7 days
        .sign(SECRET_KEY);

    return token;
}

// Verify JWT token
export async function verifyToken(token: string): Promise<JWTPayload | null> {
    try {
        const { payload } = await jwtVerify(token, SECRET_KEY);
        return {
            userId: payload.userId as string,
            email: payload.email as string,
            role: payload.role as string,
        };
    } catch (error) {
        console.error('JWT verification failed:', error);
        return null;
    }
}

// Set auth cookie
export function setAuthCookie(token: string) {
    cookies().set('auth-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });
}

// Get auth cookie
export function getAuthCookie(): string | undefined {
    return cookies().get('auth-token')?.value;
}

// Remove auth cookie
export function removeAuthCookie() {
    cookies().delete('auth-token');
}

// Get current user from cookie
export async function getCurrentUser(): Promise<JWTPayload | null> {
    const token = getAuthCookie();
    if (!token) return null;

    return await verifyToken(token);
}
