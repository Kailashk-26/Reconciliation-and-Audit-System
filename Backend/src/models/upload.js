import mongoose from "mongoose";

const uploadSchema=new mongoose.Schema(
    {
        status:{type:String,default:"Processing"},
        fileHash:String,
        records:Number,
    },
    {timestamps:true}
)

const UploadJobs=mongoose.model("uploadJob",uploadSchema);

export default UploadJobs;