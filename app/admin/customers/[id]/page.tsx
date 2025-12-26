'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiArrowLeft, FiMail, FiPhone, FiMapPin, FiCalendar } from 'react-icons/fi';

export default function CustomerDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [customer, setCustomer] = useState<any>(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCustomerData();
    }, []);

    const fetchCustomerData = async () => {
        try {
            const [customerRes, ordersRes] = await Promise.all([
                fetch(`/api/admin/customers/${params.id}`),
                fetch(`/api/admin/customers/${params.id}/orders`),
            ]);

            const customerData = await customerRes.json();
            const ordersData = await ordersRes.json();

            if (customerRes.ok) setCustomer(customerData.customer);
            if (ordersRes.ok) setOrders(ordersData.orders || []);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8">Loading...</div>;
    if (!customer) return <div className="p-8">Customer not found</div>;

    const totalSpent = orders.reduce((sum: number, order: any) => sum + (order.total || order.totalAmount || 0), 0);
    const avgOrderValue = orders.length > 0 ? totalSpent / orders.length : 0;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg">
                    <FiArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{customer.name}</h1>
                    <p className="text-gray-600">Customer Details</p>
                </div>
            </div>

            {/* Customer Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-sm font-medium text-gray-600 mb-4">Contact Information</h3>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <FiMail className="text-gray-400" />
                            <span className="text-sm">{customer.email}</span>
                        </div>
                        {customer.phone && (
                            <div className="flex items-center gap-3">
                                <FiPhone className="text-gray-400" />
                                <span className="text-sm">{customer.phone}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-3">
                            <FiCalendar className="text-gray-400" />
                            <span className="text-sm">Joined {new Date(customer.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-sm font-medium text-gray-600 mb-4">Order Statistics</h3>
                    <div className="space-y-3">
                        <div>
                            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
                            <p className="text-sm text-gray-600">Total Orders</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-green-600">${avgOrderValue.toFixed(2)}</p>
                            <p className="text-sm text-gray-600">Avg Order Value</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-sm font-medium text-gray-600 mb-4">Lifetime Value</h3>
                    <div>
                        <p className="text-3xl font-bold text-[#106EBE]">${totalSpent.toFixed(2)}</p>
                        <p className="text-sm text-gray-600 mt-2">Total Spent</p>
                    </div>
                </div>
            </div>

            {/* Order History */}
            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4">Order History</h3>
                {orders.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No orders yet</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Order #</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Total</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order: any) => (
                                    <tr key={order._id} className="border-b hover:bg-gray-50">
                                        <td className="py-3 px-4 text-sm font-medium text-[#106EBE]">
                                            {order.orderNumber || `#${order._id.slice(-6).toUpperCase()}`}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-600">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="py-3 px-4 text-sm font-semibold">
                                            ${(order.total || order.totalAmount || 0).toFixed(2)}
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                    order.status === 'shipped' ? 'bg-purple-100 text-purple-700' :
                                                        'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <Link
                                                href={`/admin/orders/${order._id}`}
                                                className="text-[#106EBE] hover:underline text-sm"
                                            >
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
