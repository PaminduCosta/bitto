import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/app/data/products';
import md5 from 'crypto-js/md5';

export async function POST(request: NextRequest) {
  try {
    const { items } = await request.json();

    if (!items || !Array.isArray(items)) {
      return NextResponse.json({ error: 'Invalid items' }, { status: 400 });
    }

    let totalAmount = 0;
    const validatedItems = [];
    const orderId = `ORDER_${Date.now()}`; // Simple order ID generation

    // Validate prices server-side
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);

      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${item.productId}` },
          { status: 404 }
        );
      }

      totalAmount += product.price * item.quantity;
      validatedItems.push({
        name: product.name,
        quantity: item.quantity,
      });
    }

    // PayHere Hash Generation
    // Hash = md5(merchant_id + order_id + amount + currency + to_upper(md5(merchant_secret)))
    const merchantId = process.env.PAYHERE_MERCHANT_ID!;
    const merchantSecret = process.env.PAYHERE_SECRET!;
    const currency = 'USD';
    const amountFormatted = totalAmount.toFixed(2); // PayHere expects 2 decimal places

    const hashedSecret = md5(merchantSecret).toString().toUpperCase();
    const hash = md5(
      merchantId + orderId + amountFormatted + currency + hashedSecret
    )
      .toString()
      .toUpperCase();

    return NextResponse.json({
      merchantId,
      orderId,
      amount: amountFormatted,
      currency,
      hash,
      items: validatedItems.map(i => `${i.name} x${i.quantity}`).join(', '),
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}