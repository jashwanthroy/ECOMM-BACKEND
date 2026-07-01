const express = require("express")
const router = express.Router()


const { createUser, loginUser } = require("../controllers/user.controller")

// console.log("User Routes Loaded!!");

router.post("/register",createUser)
router.post("/login",loginUser)



module.exports = router;