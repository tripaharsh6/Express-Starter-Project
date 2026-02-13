const {findUser}=require("../repositories/userrepository.js");
const {jwt_secret_key}=require("../config/serverconfig.js");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
async function loginUser(authDetails){
    const password=authDetails.Password;
    // check if there is a registered user with the given email or not
    const user=await findUser({Email: authDetails.Email});
    console.log(user);
    if(!user){
        throw {message:"no user found with the given email",statusCode: 404};
    }
    //2. if the user is found we need to compare plainpassword with hashing password
    const ipv=await bcrypt.compare(password,user.Password);
    if(user.Password==password){
        console.log("password matched");
    }
    else if(!ipv){
        throw {message: "Invalid password, please try again",statusCode: 401};
    }
    // 3. if the pasword is validated, create a token and return it
    const token=jwt.sign({Email: user.Email},jwt_secret_key,{ expiresIn: "1h" });
    return token


}
module.exports={loginUser};