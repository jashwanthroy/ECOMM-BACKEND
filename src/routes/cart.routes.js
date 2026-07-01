const express = require("express");
const router = express.Router()

const auth = require("../middlewares/auth.middleware")
const isAdmin = require("../middlewares/isadmin.middleware")


const {addToCart,updateProdInCart,deleteProdInCart,deleteCart} = require("../controllers/cart.controller");


console.log("Cart Routes Loaded!!!");
router.post("/addtocart",auth,addToCart)
router.patch("/:productId",auth,updateProdInCart)
router.delete("/:productId",auth,deleteProdInCart)
router.delete("/",auth,deleteCart)

module.exports = router;