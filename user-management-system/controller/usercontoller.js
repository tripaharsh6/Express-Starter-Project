const {registerUser}=require("../service/userservice.js");
async function createUser(req,res){
    console.log("CreateUser Controller called");
    console.log(req.body);
    try{
        const  response=await registerUser(req.body);
        return res.status(201).json({
              message:"Successfully registered",
              success:true,
              data: response,
              error: {}


        })
    }catch(error){
        return res.status(400).json({
            message:error.reason,
            success:false,
            data: {},
            error: error

        })
    }
}
module.exports={
    createUser
}