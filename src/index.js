const express = require("express");
const app=express();
const p=require("./config/serverconfig.js");
app.listen(p.PORT,()=>{
    console.log(`Server started at port ${p.PORT}...`);
})
// single reponsible functionality