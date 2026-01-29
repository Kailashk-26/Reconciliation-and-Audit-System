import User from "../models/user.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

export const login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        if (!email || !password){
            return res.status(400).json({message:"Fill in all fields"});
        }
        const user=await User.findOne({email});
        if (!user){
            return res.status(400).json({message:"User not found"});
        }
        const rightPassword=await bcrypt.compare(password,user.password);
        if (!rightPassword){
            return res.status(400).json({message:"Wrong password"});
        }
        const token =generateToken(user._id);
        return res.status(200).json({message:"Logged In",token,user:{name:user.name,role:user.role}})
    }catch(err){
        res.status(500).json(err.message||"Error in login")
    }
}

export const register=async(req,res)=>{
    try{
        const {name,email,password,role}=req.body;
        if (!name || !email || !password || !role){
            return res.status(400).json({message:"Fill in all fields"});
        }
        const exUser=await User.findOne({email});
        if (exUser){
            return res.status(400).json({message:"User already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10)
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });    
        return res.status(200).json({message:"Signed Up",user:{name:user.name,role:user.role}}) 
    }catch(err){
        res.status(500).json(err.message||"Error in login")
    }
}

export const logout=async(req,res)=>{
    res.status(200).json({message:"Logged out"})
}