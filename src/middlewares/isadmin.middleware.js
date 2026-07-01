const CustomError = require("../utils/customError");
const asyncHandler = require("./asyncHandler");

const isAdmin = asyncHandler(async(req,res,next)=>{
    // console.log("isAdmin MDW")
    if(req.user.role !== "admin"){
        return next(new CustomError("Admin Access Only",403))
    }
    next()
})
module.exports = isAdmin