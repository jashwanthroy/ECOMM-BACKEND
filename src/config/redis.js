const IORedis = require("ioredis");

const redis = new IORedis(process.env.REDIS_URL);

redis.on("connect", () => {
    console.log("Redis Connected");
});

redis.on("error", (err) => {
    console.error(err);
});

module.exports = redis;