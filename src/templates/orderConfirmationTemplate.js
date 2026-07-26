exports.orderConfirmationTemplate = (user, order, invoice) => {

    return `

        <h2>Order Confirmed 🎉</h2>

        <p>Hello ${user.name},</p>

        <p>Thank you for shopping with us.</p>

        <hr/>

        <h3>Order Details</h3>

        <p><strong>Order ID:</strong> ${order._id}</p>

        <p><strong>Invoice:</strong> ${invoice.invoiceNumber}</p>

        <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>

        <p><strong>Status:</strong> ${order.status}</p>

        <hr/>

        <p>Your order has been received successfully.</p>

        <p>We'll notify you once it is shipped.</p>

        <br/>

        <p>Regards,</p>

        <p>E-Commerce Team</p>

    `;

};