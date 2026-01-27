import mongoose from "mongoose";

const connectDB=async()=>{
    try{
        mongoose.connection.on("connected",()=>console.log("DB connected successfully"))
        let mongodbURI=process.env.MONGODB_URI
        if (!mongodbURI){
            console.log("Error in MongoDB URI")
        }
        if (mongodbURI.endsWith('/')){
            mongodbURI=mongodbURI.slice(0,-1)
        }
        let projectName='Audit_system'
        await mongoose.connect(`${mongodbURI}/${projectName}`)
    }catch(err){
        console.log("Error in DB connection",err)
    }
}

export default connectDB;