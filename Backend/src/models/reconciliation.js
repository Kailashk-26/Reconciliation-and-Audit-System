import mongoose from "mongoose";

const reconciliationSchema= new mongoose.Schema(
    {
        recordId:{type:mongoose.Schema.Types.ObjectId,ref:"record",required:true},
        status:{type:String,required:true},
        mismatchedFields:[String],
    },{timestamps:true}
)

const Reconciliations=mongoose.model("reconciliationsResult",reconciliationSchema);

export default Reconciliations;