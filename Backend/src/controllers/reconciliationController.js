import AuditLog from "../models/audit.js";
import Reconciliations from "../models/reconciliation.js";
import Records from "../models/record.js";
import { reconciliation } from "../services/reconciliation.ser.js";

export const getReconciliationRec=async(req,res)=>{
    try{
        const {jobId,status}=req.query;

        if (!jobId){
            return res.status(400).json({message:"Job ID is required"})
        }
        let filter={};
        if (status){
            filter.status=status;
        }
        const results = await Reconciliations.find(filter).populate({
            path: "recordId",
            match: { uploadId: jobId },
        });
        const cleaned = results.filter((r) => r.recordId);
        res.status(200).json(cleaned);
    }catch(err){
        res.status(500).json({message:err.message||"Error in Fetching results"})
    }
}

export const updateRecord = async (req, res) => {
  try {
    const {recordId} = req.params;
    const {updates} = req.body;

    const record=await Records.findById(recordId);

    if (!record) {
      return res.status(404).json({message: "Record not found"});
    }

    const oldValue = {};

    Object.keys(updates).forEach((key) => {
      oldValue[key] = record[key];
      record[key] = updates[key];
    });

    await record.save();

    await AuditLog.create({
      recordId,
      oldValue,
      newValue:updates,
      user:req.user?.name||"system",
      source:"manual",
    });

    await reconciliation(record.uploadId);

    res.json({message:"Record updated"});
  }catch(err) {
    res.status(500).json({message:"waste"||err.message});
  }
};