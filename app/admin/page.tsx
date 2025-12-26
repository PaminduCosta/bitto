'use client';

import { useEffect, useState } from 'react';
import { FiDollarSign, FiShoppingCart, FiUsers, FiPackage, FiTrendingUp, FiAlertCircle } from 'react-icons/fi';
import SalesChart from '@/app/components/admin/SalesChart';

export default function AdminDashboard() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const res = await fetch('/api/admin/stats');
            const json = await res.json();
            if (res.ok) setData(json);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading dashboard...</div>
            </div>
        );
    }

    const stats = data?.stats || {};
    const recentOrders = data?.recentOrders || [];
    const lowStockProducts = data?.lowStockProducts || [];

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-gray-600 mt-2">Welcome back! Here's what's happening today.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={stats.revenue?.value || '$0.00'}
                    change={stats.revenue?.change || '0%'}
                    trend={stats.revenue?.trend || 'neutral'}
                    icon={FiDollarSign}
                    color="blue"
                />
                <StatCard
                    title="Total Orders"
                    value={stats.orders?.value || '0'}
                    change={stats.orders?.change || '0'}
                    trend={stats.orders?.trend || 'neutral'}
                    icon={FiShoppingCart}
                    color="green"
                />
                <StatCard
                    title="Total Customers"
                    value={stats.customers?.value || '0'}
                    change={stats.customers?.change || '0%'}
                    trend={stats.customers?.trend || 'neutral'}
                    icon={FiUsers}
                    color="purple"
                />
                <StatCard
                    title="Total Products"
                    value={stats.products?.value || '0'}
                    change={stats.products?.change || '0%'}
                    trend={stats.products?.trend || 'neutral'}
                    icon={FiPackage}
                    color="orange"
                />
            </div>

            {/* Sales Chart */}
            <SalesChart />

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Orders */}
                <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h3>
                    {recentOrders.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No orders yet</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Order ID</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map((order: any) => (
                                        <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                                            <td className="py-3 px-4 text-sm font-medium text-[#106EBE]">{order.id}</td>
                                            <td className="py-3 px-4 text-sm text-gray-700">{order.customer}</td>
                                            <td className="py-3 px-4 text-sm font-semibold text-gray-900">{order.amount}</td>
                                            <td className="py-3 px-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                        order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                                                            order.status === 'shipped' ? 'bg-purple-100 text-purple-700' :
                                                                'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-sm text-gray-600">
                                                {new Date(order.date).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Low Stock Alert */}
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <FiAlertCircle className="text-red-500" size={20} />
                        <h3 className="text-lg font-semibold text-gray-900">Low Stock Alert</h3>
                    </div>
                    {lowStockProducts.length === 0 ? (
                        <p className="text-gray-500 text-sm">All products well stocked!</p>
                    ) : (
                        <div className="space-y-4">
                            {lowStockProducts.map((product: any) => (
                                <div key={product.sku} className="flex justify-between items-start border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                                    <div>
                                        <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                                        <p className="text-xs text-gray-500">{product.sku}</p>
                                    </div>
                                    <span className="text-sm font-semibold text-red-600">{product.stock} left</span>
                                </div>
                            ))}
                        </div>
                    )}
                    <button
                        onClick={() => window.location.href = '/admin/products'}
                        className="mt-4 w-full text-sm text-[#106EBE] font-medium hover:underline"
                    >
                        View All Products →
                    </button>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, change, trend, icon: Icon, color }: any) {
    const colorClasses = {
        blue: 'bg-blue-500',
        green: 'bg-green-500',
        purple: 'bg-purple-500',
        orange: 'bg-orange-500',
    };

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses[color as keyof typeof colorClasses]}`}>
                    <Icon className="text-white" size={24} />
                </div>
                {trend !== 'neutral' && (
                    <div className={`flex items-center gap-1 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        <FiTrendingUp size={16} />
                        <span className="text-sm font-medium">{change}</span>
                    </div>
                )}
            </div>
            <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
    );
}
