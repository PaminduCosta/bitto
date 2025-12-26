import { NextResponse } from 'next/server';
import dbConnect from '@/app/lib/mongodb';
import Order from '@/app/models/Order';
import User from '@/app/models/User';
import Product from '@/app/models/Product';
import { getCurrentAdmin } from '@/app/lib/adminAuth';

export async function GET() {
    try {
        const admin = await getCurrentAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        // Get today's date range
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Fetch stats
        const [
            totalOrders,
            todayOrders,
            totalCustomers,
            totalProducts,
            lowStockProducts,
            recentOrders,
        ] = await Promise.all([
            Order.countDocuments(),
            Order.countDocuments({ createdAt: { $gte: today, $lt: tomorrow } }),
            User.countDocuments(),
            Product.countDocuments(),
            Product.find({ $expr: { $lte: ['$stock', '$lowStockThreshold'] } })
                .select('name sku stock')
                .limit(5),
            Order.find()
                .populate('customer', 'name email')
                .sort({ createdAt: -1 })
                .limit(5),
        ]);

        // Calculate revenue (if you have order totals)
        const orders = await Order.find({ createdAt: { $gte: today, $lt: tomorrow } });
        const todayRevenue = orders.reduce((sum, order) => sum + (order.total || order.totalAmount || 0), 0);

        return NextResponse.json({
            stats: {
                revenue: {
                    value: `$${todayRevenue.toFixed(2)}`,
                    change: '+12.5%', // Calculate real change later
                    trend: 'up',
                },
                orders: {
                    value: totalOrders.toString(),
                    change: `+${todayOrders}`,
                    trend: 'up',
                },
                customers: {
                    value: totalCustomers.toString(),
                    change: '+15.3%',
                    trend: 'up',
                },
                products: {
                    value: totalProducts.toString(),
                    change: '0%',
                    trend: 'neutral',
                },
            },
            recentOrders: recentOrders.map(order => ({
                id: order.orderNumber || order._id.toString().slice(-6).toUpperCase(),
                customer: order.customer?.name || order.shippingAddress?.fullName || 'Guest',
                amount: `$${(order.total || order.totalAmount || 0).toFixed(2)}`,
                status: order.status || 'pending',
                date: order.createdAt,
            })),
            lowStockProducts: lowStockProducts.map(p => ({
                name: p.name,
                sku: p.sku,
                stock: p.stock,
            })),
        });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
