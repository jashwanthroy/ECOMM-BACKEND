const Product = require("../models/product.model");

const brands = [
    "Apple",
    "Samsung",
    "Sony",
    "Dell",
    "HP",
    "Lenovo",
    "Nike",
    "Adidas",
    "Puma",
    "Boat"
];

const items = [
    "Laptop",
    "Phone",
    "Shoes",
    "Headphones",
    "Keyboard",
    "Monitor",
    "Chair",
    "Watch",
    "Speaker",
    "Tablet"
];

const categories = [
    "Electronics",
    "Fashion",
    "Sports",
    "Furniture",
    "Books",
    "Beauty"
];

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

const seedProducts = async (targetCount = 10000) => {

    const existingProducts = await Product.countDocuments();

    if (existingProducts >= targetCount) {
        console.log(`Products already exist (${existingProducts})`);
        return;
    }

    const productsToCreate = targetCount - existingProducts;

    console.log(`Creating ${productsToCreate} products...`);

    const batchSize = 1000;

    for (let batch = 0; batch < productsToCreate; batch += batchSize) {

        const docs = [];

        const limit = Math.min(batch + batchSize, productsToCreate);

        for (let i = batch; i < limit; i++) {

            docs.push({
                title: `${random(brands)} ${random(items)} ${existingProducts + i + 1}`,
                description: "Generated Product",
                price: Math.floor(Math.random() * 5000) + 100,
                stock: Math.floor(Math.random() * 200) + 1,
                category: random(categories),
                images: [
                    {
                        url: "https://picsum.photos/600",
                        alt: "Product Image"
                    }
                ]
            });

        }

        await Product.insertMany(docs);

        console.log(`Inserted ${limit}/${productsToCreate}`);
    }

    console.log("Products seeded.");
};

module.exports = seedProducts;