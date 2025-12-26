export function generateInvoiceHTML(order: any, customer: any): string {
    const items = order.items || order.products || [];

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Invoice #${order.orderNumber || order._id}</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
    .header { display: flex; justify-content: space-between; margin-bottom: 30px; }
    .company { font-size: 24px; font-weight: bold; color: #106EBE; }
    .invoice-title { font-size: 28px; font-weight: bold; margin-bottom: 10px; }
    .details { margin: 20px 0; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
    th { background-color: #f5f5f5; font-weight: bold; }
    .totals { text-align: right; margin-top: 20px; }
    .total-row { font-size: 18px; font-weight: bold; margin-top: 10px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company">Shop</div>
      <div>Your Store Address</div>
      <div>Email: support@shop.com</div>
    </div>
    <div>
      <div class="invoice-title">INVOICE</div>
      <div><strong>#${order.orderNumber || order._id.toString().slice(-8).toUpperCase()}</strong></div>
      <div>Date: ${new Date(order.createdAt).toLocaleDateString()}</div>
    </div>
  </div>

  <div class="details">
    <h3>Bill To:</h3>
    <div><strong>${order.shippingAddress?.fullName || customer?.name}</strong></div>
    <div>${order.shippingAddress?.street}</div>
    <div>${order.shippingAddress?.city}, ${order.shippingAddress?.state} ${order.shippingAddress?.postalCode}</div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Item</th>
        <th>Quantity</th>
        <th>Price</th>
        <th>Total</th>
      </tr>
    </thead>
    <tbody>
      ${items.map((item: any) => `
        <tr>
          <td>${item.name || item.product?.name}</td>
          <td>${item.quantity}</td>
          <td>$${(item.price || item.product?.price || 0).toFixed(2)}</td>
          <td>$${((item.price || item.product?.price || 0) * item.quantity).toFixed(2)}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <div class="totals">
    <div>Subtotal: $${(order.subtotal || order.totalAmount || order.total || 0).toFixed(2)}</div>
    <div>Shipping: $${(order.shipping || 0).toFixed(2)}</div>
    <div>Tax: $${(order.tax || 0).toFixed(2)}</div>
    <div class="total-row">Total: $${(order.total || order.totalAmount || 0).toFixed(2)}</div>
  </div>

  <div style="margin-top: 40px; text-align: center; color: #666;">
    <p>Thank you for your business!</p>
  </div>
</body>
</html>
  `;
}
