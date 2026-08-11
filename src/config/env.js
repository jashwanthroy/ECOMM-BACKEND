require("dotenv").config();

const config = {
    NODE_ENV: process.env.NODE_ENV || "development",

    PORT: Number(process.env.PORT) || 3020,

    CONNECTION_STRING: process.env.CONNECTION_STRING,

    REDIS_URL: process.env.REDIS_URL,

    JWT_SECRET: process.env.JWT_SECRET,

    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1d",
};

module.exports = config;