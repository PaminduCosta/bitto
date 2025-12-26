import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const ADMIN_JWT_SECRET = new TextEncoder().encode(
    process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET || 'admin-secret-key'
);

interface AdminTokenPayload {
    adminId: string;
    email: string;
    role: string;
    name: string;
}

export async function generateAdminToken(payload: AdminTokenPayload): Promise<string> {
    const token = await new SignJWT({ ...payload })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(ADMIN_JWT_SECRET);

    return token;
}

export async function verifyAdminToken(token: string): Promise<AdminTokenPayload | null> {
    try {
        const { payload } = await jwtVerify(token, ADMIN_JWT_SECRET);
        return payload as unknown as AdminTokenPayload;
    } catch (error) {
        return null;
    }
}

export function setAdminAuthCookie(token: string): void {
    cookies().set('admin_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });
}

export function getAdminAuthCookie(): string | undefined {
    return cookies().get('admin_token')?.value;
}

export function removeAdminAuthCookie(): void {
    // Aggressively try to delete the cookie with all possible path/domain combinations
    const paths = ['/', '/admin'];
    const domains = [undefined, 'localhost', '127.0.0.1'];

    paths.forEach(path => {
        domains.forEach(domain => {
            cookies().set('admin_token', '', {
                path,
                domain,
                maxAge: 0,
                expires: new Date(0),
            });
        });
    });

    // Also try the standard delete
    cookies().delete('admin_token');
}

export async function getCurrentAdmin(): Promise<AdminTokenPayload | null> {
    const token = getAdminAuthCookie();
    if (!token) return null;

    return await verifyAdminToken(token);
}
