const jwt = require("jsonwebtoken")
const asyncHandler = require("./asyncHandler")

const auth = asyncHandler(async (req,res,next)=>{
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message: "Token Missing"
        })
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        return next(new CustomError("Invalid Token",401))
    }
})

module.exports = auth;