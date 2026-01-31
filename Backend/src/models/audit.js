import mongoose from "mongoose";

const auditSchema=new mongoose.Schema(
    {
        recordId:{type:mongoose.Schema.Types.ObjectId,ref:"record",required:true},
        oldValue:Object,
        newValue:Object,
        user:String,
        source:String,
    },{timestamps:true}
)

// auditSchema.pre("updateOne", () => {
//   throw new Error("Audit logs are immutable");
// });


const AuditLog=mongoose.model("auditLog",auditSchema);

export default AuditLog;