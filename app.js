require("dotenv").config()

const express = require("express")
const cookieParser = require('cookie-parser')
const {v4: uuid} = require("uuid")
const helmet = require("helmet")
const cors = require("cors")
const app = express()

const userRoutes = require("./src/routes/user.routes")
const productRoutes = require("./src/routes/product.routes")
const cartRoutes = require("./src/routes/cart.routes")
const orderRoutes = require("./src/routes/order.routes")
const healthRoutes = require("./src/routes/health.routes")

app.use((req,res,next)=>{
    console.log("API Request: ",req.method,req.url)
    req.requestId = uuid();
    next()
})
app.use(express.json())
app.use(cookieParser())
app.use(helmet())
app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true
    })
);


app.use("/api/v1/user",userRoutes)
app.use("/api/v1/prod",productRoutes)
app.use("/api/v1/cart",cartRoutes)
app.use("/api/v1/order",orderRoutes)
app.use("/api/v1/health",healthRoutes)


app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        status: "fail",
        message: err.message || "Internal Server Error"
    });
});

module.exports = app;