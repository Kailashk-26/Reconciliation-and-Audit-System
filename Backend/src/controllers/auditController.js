import AuditLog from "../models/audit.js";

export const getAuditLogs=async(req,res)=>{
    try{
        const {recordId}=req.params;

        const auditLogs=await AuditLog.find({recordId}).sort({createdAt:-1});
        res.status(200).json(auditLogs)
    }catch(err){
        res.status(500).json({ message: err.message || "Error fetching audit logs" })
    }
}