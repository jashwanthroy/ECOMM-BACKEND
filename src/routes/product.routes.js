const express = require("express");
const router = express.Router()

const auth = require("../middlewares/auth.middleware")
const isAdmin = require("../middlewares/isadmin.middleware")
const apiRateLimiter = require("../middlewares/apiRateLimiter")

const {createProduct, getProducts, searchProducts} = require("../controllers/product.controller")


// console.log("Product Routes loaded!!")
router.post("/create",auth,isAdmin,createProduct);
router.get("/getprods",auth,apiRateLimiter,getProducts)
router.get("/searchprods",auth,apiRateLimiter,searchProducts)


module.exports = router;