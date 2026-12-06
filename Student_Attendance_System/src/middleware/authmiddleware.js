import jwt from "jsonwebtoken";
import { Env } from "../config/envconfig.js";
import userModel from "../models/usermodel.js";

export async function authMiddleware(req,res,next){
    const bearerToken=req.headers.authorization;
    console.log("AUTH HEADER:", req.headers.authorization);
if(!bearerToken){
    return res.status(401).json({message:"Token missing"})
}

    const token=bearerToken.split(" ")[0]=="Bearer" ? bearerToken.split(" ")[1]:bearerToken
    if(!token){
        return res.status(401).json({message:"Unauthorized,please provide a valid token"});
    }

    const decodedPayload=jwt.verify(token,Env.jwtSecretKey);
const user = await userModel.findById(decodedPayload._id);
if(!user){
    return res.status(401).json({message:"Unauthorized,user not found"});
}

req.user={
    _id:user._id,
    email:user.email,
    role:user.role
}
console.log("User attached to request:",req.user);
next();
}