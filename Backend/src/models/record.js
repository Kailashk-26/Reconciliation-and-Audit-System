import mongoose from "mongoose";

const recordSchema=new mongoose.Schema(
    {
        uploadId:{type:mongoose.Schema.Types.ObjectId,ref:"uploadJob",required:true},
        transactionId:String,
        amount:Number,
        referenceNumber:String,
        date:Date,
    },
    {timestamps:true}
)

recordSchema.index({transactionId:1});
recordSchema.index({referenceNumber:1});
recordSchema.index({uploadJobId:1});

const Records=mongoose.model("record",recordSchema);

export default Records;