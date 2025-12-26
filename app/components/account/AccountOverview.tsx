import React from 'react';
import { useAuth } from '../../context/AuthContext';

interface AccountOverviewProps {
    setActiveTab: (tab: string) => void;
}

const AccountOverview: React.FC<AccountOverviewProps> = ({ setActiveTab }) => {
    const { user } = useAuth();

    return (
        <div className="space-y-6">
            <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-2 text-gray-800">Welcome back, {user?.name}!</h2>
                <p className="text-gray-600">
                    From your account dashboard you can view your recent orders, manage your shipping and billing addresses, and edit your password and account details.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div
                    onClick={() => setActiveTab('orders')}
                    className="bg-white shadow rounded-lg p-6 cursor-pointer hover:shadow-md transition-shadow border-l-4 border-[#106EBE]"
                >
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Orders</h3>
                    <p className="text-gray-500 text-sm">Check the status of your recent orders.</p>
                </div>

                <div
                    onClick={() => setActiveTab('addresses')}
                    className="bg-white shadow rounded-lg p-6 cursor-pointer hover:shadow-md transition-shadow border-l-4 border-[#0FFCBE]"
                >
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Addresses</h3>
                    <p className="text-gray-500 text-sm">Manage your shipping addresses.</p>
                </div>

                <div
                    onClick={() => setActiveTab('settings')}
                    className="bg-white shadow rounded-lg p-6 cursor-pointer hover:shadow-md transition-shadow border-l-4 border-gray-300"
                >
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Account Details</h3>
                    <p className="text-gray-500 text-sm">Update your password and profile.</p>
                </div>
            </div>
        </div>
    );
};

export default AccountOverview;
