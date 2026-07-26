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

    const { order, user } = await orderService.getOrderDetails(orderId, userId);

    const invoice = await invoiceService.generateInvoice(order);

    await emailService.sendOrderConfirmation(user, order, invoice);

    await orderService.markOrderProcessing(orderId);

    return {
      success: true,
    };
  },

  {
    connection: redis,
  },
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

module.exports = worker;
