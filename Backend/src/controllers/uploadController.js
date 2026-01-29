import UploadJobs from "../models/upload.js"
import { fileProcess } from "../services/fileProcess.ser.js";


export const uploadFile=async(req,res)=>{
    try{
        if (!req.file){
            return res.status(400).json({message:"No file uploaded"})
        }
        const job=await UploadJobs.create()

        fileProcess(req.file.path,job._id);
        
    }catch(err){
        res.status(500).json({ message: err.message || "Error in File uploading" })
    }
}