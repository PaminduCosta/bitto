'use client';

import React, { useState } from 'react';

interface PayHereCheckoutProps {
    items: Array<{ productId: string; quantity: number }>;
    user: {
        name: string;
        email: string;
        phone?: string;
        address?: string;
        city?: string;
        country?: string;
    };
}

const PayHereCheckout: React.FC<PayHereCheckoutProps> = ({ items, user }) => {
    const [loading, setLoading] = useState(false);

    const handleCheckout = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ items }),
            });

            const data = await response.json();

            if (data.error) {
                console.error('Checkout error:', data.error);
                alert('Checkout failed: ' + data.error);
                setLoading(false);
                return;
            }

            // Create a hidden form and submit it
            const form = document.createElement('form');
            form.method = 'POST';
            form.action = 'https://sandbox.payhere.lk/pay/checkout'; // Use sandbox for testing

            const fields = {
                merchant_id: data.merchantId,
                return_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
                cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`,
                notify_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/payhere/notify`, // We need to implement this later
                order_id: data.orderId,
                items: data.items,
                currency: data.currency,
                amount: data.amount,
                first_name: user.name.split(' ')[0],
                last_name: user.name.split(' ').slice(1).join(' ') || '',
                email: user.email,
                phone: user.phone || '0771234567',
                address: user.address || 'No.1, Galle Road',
                city: user.city || 'Colombo',
                country: user.country || 'Sri Lanka',
                hash: data.hash,
            };

            for (const key in fields) {
                if (Object.prototype.hasOwnProperty.call(fields, key)) {
                    const input = document.createElement('input');
                    input.type = 'hidden';
                    input.name = key;
                    input.value = (fields as any)[key];
                    form.appendChild(input);
                }
            }

            document.body.appendChild(form);
            form.submit();
        } catch (error) {
            console.error('Checkout error:', error);
            alert('An unexpected error occurred.');
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full mt-6 bg-[#106EBE] text-white py-3 rounded-lg font-semibold text-lg hover:bg-[#0e5a9e] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {loading ? 'Processing...' : 'Checkout with PayHere'}
        </button>
    );
};

export default PayHereCheckout;
