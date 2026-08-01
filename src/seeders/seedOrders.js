const Order = require("../models/order.model");
const User = require("../models/user.model");
const Product = require("../models/product.model");

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

const randomDate = () => {
  const now = new Date();
  const oneYearAgo = new Date();

  oneYearAgo.setFullYear(now.getFullYear() - 1);

  return new Date(
    oneYearAgo.getTime() +
      Math.random() * (now.getTime() - oneYearAgo.getTime())
  );
};

const randomStatus = () => {
  const r = Math.random();

  if (r < 0.70) return "delivered";
  if (r < 0.85) return "shipped";
  if (r < 0.95) return "processing";

  return "pending";
};

const seedOrders = async (targetCount = 2000) => {
  const existingOrders = await Order.countDocuments();

  if (existingOrders >= targetCount) {
    console.log(`Orders already exist (${existingOrders})`);
    return;
  }

  const users = await User.find({}, "_id");

  const products = await Product.find({}, "_id price stock");

  // Only products that can actually be purchased
  const availableProducts = products.filter((product) => product.stock > 0);

  if (availableProducts.length === 0) {
    throw new Error("No products with stock available.");
  }

  const ordersToCreate = targetCount - existingOrders;

  const batchSize = 500;

  console.log(`Creating ${ordersToCreate} orders...`);

  for (let batch = 0; batch < ordersToCreate; batch += batchSize) {
    const docs = [];

    const limit = Math.min(batch + batchSize, ordersToCreate);

    for (let i = batch; i < limit; i++) {
      const user = random(users);

      // Between 1 and 4 unique products
      const itemCount = Math.min(
        Math.floor(Math.random() * 4) + 1,
        availableProducts.length
      );

      const selectedProducts = new Set();

      const orderProducts = [];

      let total = 0;

      while (selectedProducts.size < itemCount) {
        const product = random(availableProducts);

        const productId = product._id.toString();

        if (selectedProducts.has(productId)) {
          continue;
        }

        selectedProducts.add(productId);

        const maxQuantity = Math.min(product.stock, 5);

        const quantity =
          Math.floor(Math.random() * maxQuantity) + 1;

        total += quantity * product.price;

        orderProducts.push({
          productId: product._id,
          quantity,
          price: product.price,
        });
      }

      const createdAt = randomDate();

      docs.push({
        userId: user._id,
        products: orderProducts,
        totalAmount: total,
        status: randomStatus(),
        createdAt,
        updatedAt: createdAt,
      });
    }

    await Order.insertMany(docs);

    console.log(
      `Inserted ${limit}/${ordersToCreate} orders`
    );
  }

  console.log("Orders seeded successfully.");
};

module.exports = seedOrders;