'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { generateInvoiceHTML } from '@/app/lib/invoice';

export default function OrderDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const downloadInvoice = () => {
        if (!order) return;

        const invoiceHTML = generateInvoiceHTML(order, order.customer);
        const blob = new Blob([invoiceHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `invoice-${order.orderNumber || order._id}.html`;
        a.click();
        URL.revokeObjectURL(url);
    };

    useEffect(() => {
        fetchOrder();
    }, []);

    const fetchOrder = async () => {
        try {
            const res = await fetch(`/api/admin/orders/${params.id}`);
            const data = await res.json();
            if (res.ok) setOrder(data.order);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (newStatus: string) => {
        setUpdating(true);
        try {
            const res = await fetch(`/api/admin/orders/${params.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            if (res.ok) {
                fetchOrder();
            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setUpdating(false);
        }
    };

    if (loading) return <div className="p-8">Loading...</div>;
    if (!order) return <div className="p-8">Order not found</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Order {order.orderNumber}</h1>
                    <p className="text-gray-600 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={downloadInvoice}
                        className="px-4 py-2 bg-[#106EBE] text-white rounded-lg hover:bg-blue-700"
                    >
                        Download Invoice
                    </button>
                    <button
                        onClick={() => router.back()}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                        Back to Orders
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold mb-4">Order Items</h3>
                        <div className="space-y-4">
                            {order.items?.map((item: any, index: number) => (
                                <div key={index} className="flex justify-between border-b pb-4 last:border-0">
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-gray-600">SKU: {item.sku}</p>
                                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-4 border-t space-y-2">
                            <div className="flex justify-between text-sm">
                                <span>Subtotal:</span>
                                <span>${order.subtotal?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Shipping:</span>
                                <span>${order.shipping?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Tax:</span>
                                <span>${order.tax?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold pt-2 border-t">
                                <span>Total:</span>
                                <span>${order.total?.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold mb-4">Shipping Address</h3>
                        <div className="text-sm text-gray-700 space-y-1">
                            <p className="font-medium">{order.shippingAddress?.fullName}</p>
                            <p>{order.shippingAddress?.street}</p>
                            <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}</p>
                            <p>{order.shippingAddress?.country}</p>
                            <p>{order.shippingAddress?.phone}</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold mb-4">Status</h3>
                        <select
                            value={order.status}
                            onChange={(e) => updateStatus(e.target.value)}
                            disabled={updating}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#106EBE]"
                        >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold mb-4">Customer</h3>
                        <div className="text-sm space-y-1">
                            <p className="font-medium">{order.customer?.name}</p>
                            <p className="text-gray-600">{order.customer?.email}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold mb-4">Payment</h3>
                        <div className="text-sm space-y-2">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Status:</span>
                                <span className="capitalize font-medium">{order.paymentStatus}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Method:</span>
                                <span className="capitalize">{order.paymentMethod}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
