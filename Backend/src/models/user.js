import mongoose from "mongoose";

const userSchema=new mongoose.Schema(
    {
        name:{type:String,required:true},
        email:{type:String,unique:true,lowercase:true,required:true},
        password:{type:String,required:true},
        role:{type:String,enum:["admin","analyst","viewer"],required:true},
    },{timeStamps:true}
)

const User=mongoose.model("user",userSchema);

export default User;
