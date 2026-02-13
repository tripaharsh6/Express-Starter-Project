const moongoose=require("mongoose");
const p=require("./serverconfig.js");
async function connectdb(){
        try{
            await moongoose.connect(p.db_url);
            //console.log(p.db_url)
            console.log("connected to db");
        }catch(error){
            console.log("Unable to connect db");
            console.log(error);
        }
}
module.exports={
    connectdb
}