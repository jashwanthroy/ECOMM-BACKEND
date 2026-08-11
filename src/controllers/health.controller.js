const express = require("express")
const config = require("../config/env")
const redis = require("../config/redis")

exports.health = (req, res) => {
    res.status(200).json({
        status: "healthy",
        service: "ecommerce-backend",
        environment: config.NODE_ENV,
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
};
exports.readiness = async (req, res) => {
    const mongoReady = mongoose.connection.readyState === 1;

    const redisReady = redis.status === "ready";

    if (mongoReady && redisReady) {
        return res.status(200).json({
            status: "ready",
            database: "connected",
            redis: "connected"
        });
    }

    return res.status(503).json({
        status: "not_ready",
        database: mongoReady ? "connected" : "disconnected",
        redis: redisReady ? "connected" : "disconnected"
    });
};