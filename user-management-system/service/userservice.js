const {findUser,createUser}=require("../repositories/userrepository.js");
async function registerUser(userDetails){
    console.log("Hitting service layer");
    // it will create a brand new user in the db

    //1. we need to check if the user with this email and mobile number exists or not
    const user= await findUser({
            Email:userDetails.Email,
            MobileNumber:userDetails.MobileNumber
    })
    //2. if not then create the user in the database
    if(user){
        throw {reason:"user with given email and mobile number already exists",statusCode: 400};
    }
    const newUser=await createUser({
        Email:userDetails.Email,
        Password:userDetails.Password,
        FirstName:userDetails.FirstName,
        LastName:userDetails.LastName,
        MobileNumber:userDetails.MobileNumber
    });
    if(!newUser){
        throw{reason:"Something went wrong, cannot create user", statusCode: 500}
    }
        return newUser;
     //3. return the details of created user
                
}
module.exports={registerUser};