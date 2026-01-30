import mongoose from "mongoose";

const recordSchema=new mongoose.Schema(
    {
        uploadId:{type:mongoose.Schema.Types.ObjectId,ref:"uploadJob",required:true},
        transactionId:String,
        amount:Number,
        referenceNo:String,
        date:Date,
    },
    {timeStamps:true}
)

recordSchema.index({transactionId:1});
recordSchema.index({referenceNo:1});
recordSchema.index({uploadJobId:1});

const Records=mongoose.model("record",recordSchema);

export default Records;