const express=require("express");
const login=require("../controller/authController.js");
//const isLoggedIn=require("../validation/authvalidator.js");
const authRouter=express.Router();

// authRouter.post('/login',login) // this is a route registration
authRouter.post('/login', (req, res, next) => {
    console.log("🔥 ROUTER HIT");
    next();
}, login);

module.exports=authRouter;