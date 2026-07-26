exports.generateInvoice = async (order) => {

    console.log("Generating Invoice...");

    await new Promise(resolve => setTimeout(resolve, 2000));

    const invoice = {

        invoiceNumber:
            "INV-" + Date.now(),

        orderId:
            order._id,

        amount:
            order.totalAmount,

        generatedAt:
            new Date()

    };

    console.log("Invoice Generated");

    return invoice;

};