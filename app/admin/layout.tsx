import { redirect } from 'next/navigation';
import { getCurrentAdmin } from '@/app/lib/adminAuth';
import AdminSidebar from '@/app/components/admin/AdminSidebar';
import AdminTopbar from '@/app/components/admin/AdminTopbar';

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const admin = await getCurrentAdmin();

    if (!admin) {
        redirect('/admin-login');
    }

    return (
        <div className="flex h-screen bg-gray-50">
            <AdminSidebar />
            <div className="flex-1 md:ml-64 flex flex-col overflow-hidden">
                <AdminTopbar admin={admin} />
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
