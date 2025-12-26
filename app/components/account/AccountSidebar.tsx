import React from 'react';
import {
    FiGrid,
    FiPackage,
    FiMapPin,
    FiHeart,
    FiRefreshCw,
    FiSettings,
    FiLogOut
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

interface AccountSidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const AccountSidebar: React.FC<AccountSidebarProps> = ({ activeTab, setActiveTab }) => {
    const { logout } = useAuth();

    const menuItems = [
        { id: 'overview', label: 'Dashboard', icon: FiGrid },
        {
            id: 'orders',
            label: 'My Orders',
            icon: FiPackage,
            subItems: [
                { id: 'orders-all', label: 'All Orders', filter: 'all' },
                { id: 'orders-processing', label: 'Processing', filter: 'processing' },
                { id: 'orders-shipped', label: 'Shipped', filter: 'shipped' },
                { id: 'orders-delivered', label: 'Delivered', filter: 'delivered' },
            ]
        },
        { id: 'addresses', label: 'My Addresses', icon: FiMapPin },
        { id: 'wishlist', label: 'Wishlist', icon: FiHeart },
        { id: 'refunds', label: 'Refunds', icon: FiRefreshCw },
        { id: 'settings', label: 'Settings', icon: FiSettings },
    ];

    return (
        <div className="bg-white shadow rounded-lg relative overflow-hidden">
            <nav className="flex flex-col">
                {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    // Check if this item or any of its sub-items is active
                    const isItemActive = activeTab === item.id;
                    const isSubItemActive = item.subItems?.some(sub => sub.id === activeTab);
                    const isActive = isItemActive || isSubItemActive;

                    // For the accordion behavior:
                    // We want it open if it's active OR if it's being hovered.
                    // We'll use 'group-hover' for the hover part.
                    // We'll use a conditional class for the 'stay open' part.

                    return (
                        <div key={item.id} className="group">
                            <button
                                onClick={() => setActiveTab(item.subItems ? item.subItems[0].id : item.id)}
                                className={`flex items-center px-6 py-4 text-sm font-medium transition-colors duration-200 w-full text-left relative z-10
                                    ${isActive
                                        ? 'bg-[#106EBE] text-white'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-[#106EBE]'}
                                `}
                            >
                                <Icon className={`mr-3 text-lg ${isActive ? 'text-white' : 'text-gray-400'}`} />
                                {item.label}
                            </button>

                            {/* Accordion Sub-items */}
                            {item.subItems && (
                                <div className={`
                                    bg-gray-50 overflow-hidden transition-all duration-300 ease-in-out
                                    ${isActive ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 group-hover:max-h-96 group-hover:opacity-100'}
                                `}>
                                    {item.subItems.map((subItem) => (
                                        <button
                                            key={subItem.id}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setActiveTab(subItem.id);
                                            }}
                                            className={`block w-full text-left pl-14 pr-4 py-3 text-sm transition-colors border-l-4
                                                ${activeTab === subItem.id
                                                    ? 'border-[#106EBE] text-[#106EBE] font-medium bg-blue-50'
                                                    : 'border-transparent text-gray-500 hover:text-[#106EBE] hover:bg-gray-100'}
                                            `}
                                        >
                                            {subItem.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}

                <div className="border-t border-gray-100 mt-2 pt-2">
                    <button
                        onClick={logout}
                        className="flex items-center px-6 py-4 text-sm font-medium text-red-600 hover:bg-red-50 w-full text-left transition-colors duration-200"
                    >
                        <FiLogOut className="mr-3 text-lg" />
                        Logout
                    </button>
                </div>
            </nav>
        </div>
    );
};

export default AccountSidebar;
