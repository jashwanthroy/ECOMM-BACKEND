const config = require("./src/config/env");
require("./src/config/validateEnv");

const connectDB = require("./src/config/db");

const app = require("./app");

const redis = require("./src/config/redis");

(async () => {
    await connectDB();

    const server = app.listen(config.PORT, () => {
        console.log(
            `Server running on port ${config.PORT}`
        );
    });

    let isShuttingDown = false;

    const shutdown = async () => {
        if(isShuttingDown){
            return;
        }
        isShuttingDown = true;
        console.log("Gracefully shutting down...");

        server.close(async () => {
            try{
                await redis.quit();
    
                const mongoose = require("mongoose");
                await mongoose.connection.close();
    
                console.log("Shutdown complete.");
    
                process.exit(0);
            }catch(err){
                console.error("Shutdown failed:",err);
                process.exit(1);
            }
        });
    };

    process.on("SIGINT", shutdown);

    process.on("SIGTERM", shutdown);
})();