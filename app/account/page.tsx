'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import AccountSidebar from '../components/account/AccountSidebar';
import AccountOverview from '../components/account/AccountOverview';
import MyOrders from '../components/account/MyOrders';
import MyAddresses from '../components/account/MyAddresses';
import Wishlist from '../components/account/Wishlist';
import Refunds from '../components/account/Refunds';
import Settings from '../components/account/Settings';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileFooter from '../components/MobileFooter';

export default function AccountPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    const renderContent = () => {
        if (activeTab.startsWith('orders')) {
            const filter = activeTab === 'orders' ? 'all' : activeTab.replace('orders-', '');
            return <MyOrders filter={filter} />;
        }

        switch (activeTab) {
            case 'overview':
                return <AccountOverview setActiveTab={setActiveTab} />;
            case 'addresses':
                return <MyAddresses />;
            case 'wishlist':
                return <Wishlist />;
            case 'refunds':
                return <Refunds />;
            case 'settings':
                return <Settings />;
            default:
                return <AccountOverview setActiveTab={setActiveTab} />;
        }
    };

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-50 pt-28 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
                        {/* Sidebar */}
                        <aside className="lg:col-span-3 mb-6 lg:mb-0">
                            <AccountSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
                        </aside>

                        {/* Main Content */}
                        <main className="lg:col-span-9">
                            {renderContent()}
                        </main>
                    </div>
                </div>
            </div>
            <div className="hidden sm:block"> <Footer /></div>
            <div className="block sm:hidden"><MobileFooter /></div>
        </>
    );
}
