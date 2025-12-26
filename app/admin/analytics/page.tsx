'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FiDollarSign, FiShoppingCart, FiTrendingUp, FiPackage } from 'react-icons/fi';

const COLORS = ['#106EBE', '#0FFCBE', '#FF6B6B', '#4ECDC4', '#FFE66D'];

export default function AnalyticsPage() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [dateRange, setDateRange] = useState('7days');

    useEffect(() => {
        fetchAnalytics();
    }, [dateRange]);

    const fetchAnalytics = async () => {
        try {
            // In production, fetch from API with date range
            // For now, using mock data
            setData({
                overview: {
                    totalRevenue: 45230.50,
                    totalOrders: 342,
                    averageOrderValue: 132.25,
                    totalProducts: 156,
                },
                salesData: [
                    { date: 'Mon', sales: 1200, orders: 12 },
                    { date: 'Tue', sales: 1900, orders: 18 },
                    { date: 'Wed', sales: 1500, orders: 14 },
                    { date: 'Thu', sales: 2200, orders: 22 },
                    { date: 'Fri', sales: 2800, orders: 28 },
                    { date: 'Sat', sales: 3200, orders: 31 },
                    { date: 'Sun', sales: 2600, orders: 25 },
                ],
                topProducts: [
                    { name: 'Product A', sales: 5200 },
                    { name: 'Product B', sales: 4100 },
                    { name: 'Product C', sales: 3800 },
                    { name: 'Product D', sales: 2900 },
                    { name: 'Product E', sales: 2400 },
                ],
                ordersByStatus: [
                    { name: 'Delivered', value: 180 },
                    { name: 'Processing', value: 85 },
                    { name: 'Shipped', value: 52 },
                    { name: 'Pending', value: 25 },
                ],
            });
        } catch (error) {
            console.error('Failed to fetch analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex items-center justify-center h-64">Loading analytics...</div>;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
                    <p className="text-gray-600 mt-1">Insights and performance metrics</p>
                </div>
                <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#106EBE]"
                >
                    <option value="7days">Last 7 Days</option>
                    <option value="30days">Last 30 Days</option>
                    <option value="90days">Last 90 Days</option>
                </select>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={`$${data.overview.totalRevenue.toLocaleString()}`}
                    icon={FiDollarSign}
                    color="blue"
                />
                <StatCard
                    title="Total Orders"
                    value={data.overview.totalOrders.toString()}
                    icon={FiShoppingCart}
                    color="green"
                />
                <StatCard
                    title="Avg Order Value"
                    value={`$${data.overview.averageOrderValue.toFixed(2)}`}
                    icon={FiTrendingUp}
                    color="purple"
                />
                <StatCard
                    title="Products Sold"
                    value={data.overview.totalProducts.toString()}
                    icon={FiPackage}
                    color="orange"
                />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Sales Trend */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={data.salesData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="sales" stroke="#106EBE" strokeWidth={2} name="Sales ($)" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Orders Trend */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Volume</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data.salesData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="orders" fill="#0FFCBE" name="Orders" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Top Products */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Selling Products</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data.topProducts} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis dataKey="name" type="category" />
                            <Tooltip />
                            <Bar dataKey="sales" fill="#106EBE" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Orders by Status */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Orders by Status</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={data.ordersByStatus}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {data.ordersByStatus.map((entry: any, index: number) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Note */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                    <strong>Note:</strong> Analytics data shown is for demonstration purposes. In production,
                    connect to your actual database to fetch real analytics data.
                </p>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon: Icon, color }: any) {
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
            </div>
            <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
    );
}
