// Simple email notification utility
// In production, integrate with SendGrid, AWS SES, or similar service

export async function sendOrderStatusEmail(order: any, newStatus: string) {
    // This is a placeholder implementation
    // In production, you would call an email service API

    const emailContent = generateEmailTemplate(order, newStatus);

    console.log('📧 Email notification (demo mode):');
    console.log(`To: ${order.customer?.email || order.shippingAddress?.email}`);
    console.log(`Subject: Order ${order.orderNumber} - Status Updated to ${newStatus}`);
    console.log(`Body: ${emailContent}`);

    // In production, uncomment and configure:
    /*
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        personalizations: [{
          to: [{ email: order.customer?.email }],
          subject: `Order ${order.orderNumber} - Status Updated`
        }],
        from: { email: 'noreply@shop.com' },
        content: [{ type: 'text/html', value: emailContent }]
      })
    });
    */

    return { success: true, demo: true };
}

function generateEmailTemplate(order: any, status: string): string {
    const statusMessages: any = {
        processing: 'Your order is being processed and will ship soon.',
        shipped: 'Great news! Your order has been shipped.',
        delivered: 'Your order has been delivered. Thank you for shopping with us!',
        cancelled: 'Your order has been cancelled. If you have any questions, please contact us.',
    };

    return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #106EBE; color: white; padding: 20px; text-align: center; }
        .content { background: #f9f9f9; padding: 20px; margin: 20px 0; }
        .footer { text-align: center; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Order Update</h1>
        </div>
        <div class="content">
          <h2>Order #${order.orderNumber}</h2>
          <p><strong>Status:</strong> ${status.toUpperCase()}</p>
          <p>${statusMessages[status] || 'Your order status has been updated.'}</p>
          <p><strong>Order Total:</strong> $${(order.total || order.totalAmount).toFixed(2)}</p>
        </div>
        <div class="footer">
          <p>Thank you for shopping with us!</p>
          <p>If you have any questions, please contact support@shop.com</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
