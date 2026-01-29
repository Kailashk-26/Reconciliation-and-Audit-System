import mongoose from "mongoose";

const recordSchema=new mongoose.Schema(
    {
        uploadId:{type:mongoose.Schema.Types.ObjectId,ref:"uploadJob",required:true},
        transactionId:String,
        amount:Number,
        referenceNo:String,
        date:date,
    },
    {timeStamps:true}
)

const Records=mongoose.model("record",recordSchema);

export default Records;