import mongoose from "mongoose";

const recordSchema=new mongoose.Schema(
    {
        fileUploadId:{type:mongoose.Schema.Types.ObjectId,ref:"uploadJob",required:true},
        transactionId:String,
        amount:Number,
        referenceId:String,
        date:date,
    },
    {timeStamps:true}
)

const Records=mongoose.model("record",recordSchema);

export default Records;