'use client';

import { useState, useEffect } from 'react';
import { FiBell, FiUser } from 'react-icons/fi';

export default function AdminTopbar({ admin }: { admin: any }) {

    return (
        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
            {/* Page Title - can be made dynamic */}
            <div>
                <h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-6">
                {/* Notifications */}
                <button className="relative text-gray-600 hover:text-gray-900">
                    <FiBell size={22} />
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        3
                    </span>
                </button>

                {/* Admin Info */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#106EBE] rounded-full flex items-center justify-center text-white font-semibold">
                        <FiUser size={20} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-800">{admin?.name || 'Admin'}</p>
                        <p className="text-xs text-gray-500">{admin?.email}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
