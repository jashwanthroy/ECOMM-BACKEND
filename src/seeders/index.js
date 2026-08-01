require("dotenv").config();

const mongoose = require("mongoose");

const seedUsers = require("./seedUsers");
const seedProducts = require("./seedProducts");
const seedOrders = require("./seedOrders");

const MONGO_URI = process.env.CONNECTION_STRING;

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);

        console.log("MongoDB Connected");
    } catch (err) {
        console.error("MongoDB Connection Failed");
        console.error(err.message);
        process.exit(1);
    }
};

const runSeeder = async () => {
    try {
        console.log("====================================");
        console.log("Starting Database Seeding...");
        console.log("====================================");

        await connectDB();

        console.time("Total Seeding Time");

        // Order matters
        await seedUsers(500);
        await seedProducts(10000);
        await seedOrders(2000);

        console.timeEnd("Total Seeding Time");

        console.log("====================================");
        console.log("Database Seeding Completed");
        console.log("====================================");
    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.connection.close();
        console.log("MongoDB Connection Closed");
        process.exit(0);
    }
};

runSeeder();