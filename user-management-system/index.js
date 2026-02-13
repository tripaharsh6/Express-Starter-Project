const express = require("express");
const c=require("./config/dbconfig.js");
const app=express();
const UserRouter=require("./routes/userroutes.js");
const CartRouter=require("./routes/cartroutes.js");
const authRouter=require("./routes/authroute.js");
const cookieParser=require("cookie-parser");
const isLoggedIn=require("./validation/authvalidator.js");
const sendmail=require("./config/nodemailer.js");
//const bodyparser=require("body-parser");
app.use(cookieParser());
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended:true}));
// routing middleware
// if your req route starts with  /users then handle it using UserRouter
app.use('/users',UserRouter); // connects the router to the server
app.use('/carts',CartRouter);
app.use('/auth',authRouter);


const p=require("./config/serverconfig.js");
const user=require("./schema/index.js");

app.get('/ping',sendmail,(req,res)=>{
    //console.log(req.user);
    // console.log(req.body);
    // console.log(req.cookies);
    return res.json({message:"Hello"});
})




app.listen(p.PORT,async ()=>{
    await c.connectdb();
    console.log(`Server started at port ${p.PORT}...`);
    // const newuser=await user.create({
    //     FirstName:"Harsh Mani",
    //     LastName:"Tripathi",
    //     Email:"tripaharsh1234567890987654321@gmail.com",
    //     Password:"Harsh03112005@",
    //     MobileNumber:"9565239000"
    // })
    // console.log("Created new User: ",newuser);
})
// single reponsible functionality