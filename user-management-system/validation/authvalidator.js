const jwt=require('jsonwebtoken');
const {jwt_secret_key}=require("../config/serverconfig.js");
async function isLoggedIn(req,res,next){
    const token=req.cookies["authtoken"];
    if(!token){
        return res.status(500).json({
            success: false,
            data:{},
            error: "not authenticated",
            message:"no auth token provided"

        })
    }
    const  decoded=jwt.verify(token,jwt_secret_key);
    if(!decoded){
        return res.status(500).json({
            success: false,
            data:{},
            error: "not authenticated",
            message:"no invalid token provided"

        })
    }
    // if reached here , then user is authenticated allow them to access  the api
    req.user={
        Email: decoded.Email
    }
    next();
}
module.exports=isLoggedIn;