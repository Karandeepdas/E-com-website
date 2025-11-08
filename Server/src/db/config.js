
import mongoose from "mongoose"
async function db_connect(){
    try{
       const url=process.env.MONGO_URL;
       await mongoose.connect(url);
       console.log("connected succesfully")
    }
    catch (err){
       console.error(" Connection failed:", err.message);
      throw new Error("db connection error");
    }
}
export default db_connect;