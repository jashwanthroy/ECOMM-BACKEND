const mongoose = require("mongoose");
const config = require("./env");

const connectDB = async () => {
    try {
        await mongoose.connect(config.CONNECTION_STRING);

        console.log("MongoDB Connected");
    } catch (err) {
        console.error("MongoDB Connection Failed:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;