// Resource - user
// /users
const express=require("express");
const {createUser}=require("../controller/usercontoller.js");
// we have to initialize a router object to add routes in a new file
// routers are used for  segregrating your routes in different modules
const app=express.Router();

app.post('/',createUser) // this is a route registration
module.exports=app; // exporting the router