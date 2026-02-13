const dotenv=require("dotenv");
const path = require("path");
dotenv.config({
  path: path.resolve(__dirname, "../../.env")
}); 
module.exports={
    PORT:process.env.PORT,
    db_url:process.env.db_url,
    jwt_secret_key:process.env.jwt_secret_key,
    email:process.env.email,
    password:process.env.password
}
console.log(process.env.PORT);
