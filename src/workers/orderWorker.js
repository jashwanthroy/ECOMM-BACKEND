const { Worker } = require("bullmq");

const redis = require("../config/redis");

const invoiceService = require("../services/invoice.service");
const emailService = require("../services/email.service");
const orderService = require("../services/order.service");

const worker = new Worker(
    "orderQueue",

    async (job) => {
        console.log("--------------------------------");
        console.log(`Processing Job ${job.id}`);
        console.log(job.name);

        const { orderId, userId } = job.data;

        const { order, user } =
            await orderService.getOrderDetails(orderId, userId);

        const invoice =
            await invoiceService.generateInvoice(order);

        await emailService.sendOrderConfirmation(
            user,
            order,
            invoice
        );

        await orderService.markOrderProcessing(orderId);

        return {
            success: true,
        };
    },

    {
        connection: redis,
    }
);

worker.on("completed", (job) => {
    console.log(`Job ${job.id} Completed`);
});

worker.on("failed", (job, err) => {
    console.log(`Job ${job.id} Failed`);
    console.log(err.message);
});

worker.on("error", (err) => {
    console.log(err);
});


let isShuttingDown = false;

const shutdown = async () => {
    if (isShuttingDown) {
        return;
    }

    isShuttingDown = true;

    console.log("Gracefully shutting down worker...");

    try {
        await worker.close();

        await redis.quit();

        const mongoose = require("mongoose");
        await mongoose.connection.close();

        console.log("Worker shutdown complete.");

        process.exit(0);
    } catch (err) {
        console.error("Worker shutdown failed:", err);

        process.exit(1);
    }
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

module.exports = worker;