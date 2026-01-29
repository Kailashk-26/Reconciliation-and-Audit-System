import mongoose from "mongoose";

const auditSchema=new mongoose.Schema(
    {
        recordId:{type:mongoose.Schema.Types.ObjectId,ref:"record",required:true},
        oldValue:Number,
        newValue:Number,
        user:String,
        source:String,
    },{timeStamps:true}
)

const AuditLog=mongoose.model("auditLog",auditSchema);

export default AuditLog;