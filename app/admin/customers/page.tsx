'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiSearch, FiEye, FiDownload } from 'react-icons/fi';
import { exportToCSV } from '@/app/lib/csvExport';

export default function CustomersPage() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const res = await fetch('/api/admin/customers');
            const data = await res.json();
            if (res.ok) setCustomers(data.customers || []);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleExport = () => {
        if (customers.length === 0) {
            alert('No customers to export');
            return;
        }

        const exportData = customers.map((customer: any) => ({
            'Name': customer.name,
            'Email': customer.email,
            'Joined Date': new Date(customer.createdAt).toLocaleDateString(),
        }));

        exportToCSV(exportData, 'customers');
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
                    <p className="text-gray-600 mt-1">Manage customer accounts</p>
                </div>
                <button
                    onClick={handleExport}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                    <FiDownload /> Export CSV
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center">Loading...</div>
                ) : (
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Joined</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.map((customer: any) => (
                                <tr key={customer._id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-4">{customer.name}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{customer.email}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">
                                        {new Date(customer.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="py-3 px-4">
                                        <Link href={`/admin/customers/${customer._id}`} className="text-blue-600 hover:text-blue-800">
                                            <FiEye />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
