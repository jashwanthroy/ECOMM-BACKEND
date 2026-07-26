const express = require("express")
const router = express.Router()

const authRateLimiter = require("../middlewares/authRateLimiter")

const { createUser, loginUser } = require("../controllers/user.controller")

// console.log("User Routes Loaded!!");

router.post("/register",authRateLimiter,createUser)
router.post("/login",authRateLimiter,loginUser)



module.exports = router;