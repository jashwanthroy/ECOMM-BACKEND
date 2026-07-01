const express = require("express");
const router = express.Router()

const auth = require("../middlewares/auth.middleware")
const isAdmin = require("../middlewares/isadmin.middleware")


const {createProduct, getProducts, searchProducts} = require("../controllers/product.controller")


// console.log("Product Routes loaded!!")
router.post("/create",auth,isAdmin,createProduct);
router.get("/getprods",auth,getProducts)
router.get("/searchprods",auth,searchProducts)


module.exports = router;