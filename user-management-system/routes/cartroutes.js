const express=require("express");
const app=express.Router();
const {getCartById}=require("../controller/cartcontroller.js");
app.get('/:id',getCartById);
module.exports=app;