const mongoose = require("mongoose");
const Product = require("../ecomm-backend/src/models/product.model");

mongoose.connect("mongodb://localhost:27017/ecommerce");

const categories = [
  "Mobile",
  "Laptop",
  "Tablet",
  "Headphones",
  "Watch"
];

const products = [];

for (let i = 1; i <= 100; i++) {
  products.push({
    title: `Product ${i}`,
    description: `This is the description for Product ${i}`,
    price: Math.floor(Math.random() * 90000) + 1000,
    stock: Math.floor(Math.random() * 100) + 1,
    category: categories[Math.floor(Math.random() * categories.length)],
    images: [
      {
        url: `https://picsum.photos/300/300?random=${i}`,
        alt: `Product ${i}`
      }
    ]
  });
}

async function seed() {
  try {
    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("100 products inserted");

    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}

seed();