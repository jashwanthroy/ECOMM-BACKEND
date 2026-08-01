require("dotenv").config()

const express = require("express")
const cookieParser = require('cookie-parser')
const app = express()


const userRoutes = require("./src/routes/user.routes")
const productRoutes = require("./src/routes/product.routes")
const cartRoutes = require("./src/routes/cart.routes")
const orderRoutes = require("./src/routes/order.routes")

app.use((req,res,next)=>{
    console.log("API Request: ",req.method,req.url)
    next()
})
app.use(express.json())
app.use(cookieParser())


app.use("/user",userRoutes)
app.use("/prod",productRoutes)
app.use("/cart",cartRoutes)
app.use("/order",orderRoutes)


app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        status: "fail",
        message: err.message || "Internal Server Error"
    });
});

module.exports = app;