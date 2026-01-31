import UploadJobs from "../models/upload.js"
import { fileProcess } from "../services/fileProcess.ser.js";


export const uploadFile=async(req,res)=>{
    try{
        if (!req.file){
            return res.status(400).json({message:"No file uploaded"})
        }
        const job=await UploadJobs.create({status: "Processing",})
        const mapping = JSON.parse(req.body.mapping || "{}");

        fileProcess(req.file.path,job._id,mapping);


        res.status(200).json({message:"File uploaded",jobId: job._id});
        
    }catch(err){
        res.status(500).json({ message: err.message || "Error in File uploading" })
    }
}