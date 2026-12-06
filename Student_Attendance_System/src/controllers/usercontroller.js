import userModel from "../models/usermodel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Env } from "../config/envconfig.js";

export async function createUser(req,res){
    const {email,fullName,password}=req.body;
      const regExp= /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
      if(regExp.test(email)===false){
        return res.status(400).json({message:"Invalid email format"})
      }

      if(!password || !fullName){
        return res.status(400).json({message:"All field are reqired"})
      }

      const existingUser = await userModel.findOne({ email });
if (existingUser) {
  return res.status(400).json({ message: "User already exists, please try with another email" });
}

const hashedPassword=bcrypt.hashSync(password,10);
const user=await userModel.create({
    email:email,
    fullName:fullName,
    password:hashedPassword
})
if(!user){
    return res.status(500).json({message:"Internal Server error"});
}
return res.status(201).json({
    message:"User created successfully"
})
}

export async function loginUser(req,res){
    const{email,password}=req.body;
    if(!email|| !password){
        return res.status(400).json({message:"please provide your email and password"});
    }

const user = await userModel.findOne({ email });
        if(!user){
            return res.status(404).json({message:"User not found please register first"})
        }
const isPasswordMatch=bcrypt.compareSync(password,user.password);
if(!isPasswordMatch){
    return res.status(401).json({message:"Invalid password please try again"})
}

const payload={
    _id:user._id,
    email:user.email,
    fullName:user.fullName,
    role:user.role
}

const token=jwt.sign(payload,Env.jwtSecretKey,{expiresIn:"3d"});
return res.status(200).json({
    message:"Login successsful",
    access_token:token
})
}