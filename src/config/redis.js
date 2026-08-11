const IORedis = require("ioredis");
const config = require("./env");

const redis = new IORedis(config.REDIS_URL,{
        maxRetriesPerRequest: null,
    }
);

redis.on("connect", () => {
    console.log("Redis Connected");
});

redis.on("error", (err) => {
    console.error("Redis Error:", err.message);
});

module.exports = redis;