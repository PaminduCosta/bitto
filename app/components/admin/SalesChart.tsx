'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SalesChartProps {
    data?: Array<{ date: string; sales: number }>;
}

export default function SalesChart({ data }: SalesChartProps) {
    // Default mock data if none provided
    const chartData = data || [
        { date: 'Mon', sales: 1200 },
        { date: 'Tue', sales: 1900 },
        { date: 'Wed', sales: 1500 },
        { date: 'Thu', sales: 2200 },
        { date: 'Fri', sales: 2800 },
        { date: 'Sat', sales: 3200 },
        { date: 'Sun', sales: 2600 },
    ];

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales Overview (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="sales" stroke="#106EBE" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
