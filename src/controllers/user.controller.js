const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

const User = require("../models/user.model")

const asyncHandler = require("../middlewares/asyncHandler")
const CustomError = require("../utils/customError")

// Register or Create User
exports.createUser = asyncHandler(async(req,res,next)=>{
    // console.log("Register Hitted!!")
    const {name,email,password,role} = req.body;
    if(!name || !email || !password){
        return next(new CustomError("Required Fields!!",400))
    }
    const anyUser = await User.findOne({ email })
    if(anyUser){
        return next(new CustomError("User Already Exists",400))
    }
    const user = await User.create({
        name,
        email,
        password,
        role
    })
    res.status(201).json({
        status: "success",
        message: `${user.name} Registered Successfully!!`
    })
})

// Login User
exports.loginUser = asyncHandler(async(req,res,next)=>{
    // console.log("login Hitted!!")
    const {email, password} = req.body;
    if(!email || !password){
        return next(new CustomError("Enter the Required Fields!!",400));
    }
    const user = await User.findOne({ email })
    if(!user){
        return next(new CustomError("User Doesn't Exist, Try to Register!!",401))
    }
    const ispswdMatch = await bcrypt.compare(password,user.password)
    if(!ispswdMatch){
        return next(new CustomError("Invalid Credentials",401))
    }
    const token = jwt.sign(
        {
            userId: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "10m"
        }
    )
    const cookieOptions = {
        expires: new Date(Date.now() + 5 * 60 * 1000),
        httpOnly: true,
        secure: false
    }
    res.status(200).cookie("token",token,cookieOptions).json({
        status: "success",
        message: `${user.name} Logged In Successfully!!`
    })
})