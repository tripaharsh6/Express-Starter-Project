const {loginUser}=require("../service/authService.js");
async function login(req,res){
    try{
        console.log(req.body)
        console.log("Harsh")
        const loginPayload=req.body;
        const response=await loginUser(loginPayload);
        res.cookie('authtoken',response,{
            httpOnly: true,
            secure: false,
            maxAge: 7*24*60*60*1000

        })
        return res.status(200).json({
            success:true,
            mesage:"logged in successfully",
            data: {},
            error: {}
        })
    }catch(error){
        return res.status(401).json({
            success:false,
            message:error.message,
            data: {},
            error:error
        })
    }

}
module.exports=login;