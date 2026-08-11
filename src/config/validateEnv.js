const config = require("./env");

const requiredVariables = [
    "CONNECTION_STRING",
    "REDIS_URL",
    "JWT_SECRET"
];

requiredVariables.forEach((key) => {
    if (!config[key]) {
        throw new Error(`Missing environment variable: ${key}`);
    }
});