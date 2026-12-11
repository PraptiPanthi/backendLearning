
import mongoose from "mongoose"
const userSchema = new mongoose.Schema(
  {
    name:{
        type:String
    },
    email:{
        type:String
    },
    role:{
        type:String,
        enum:["developer","manager","admin"],
        default:"developer"
    },
    permission:{
        type:[String],
        enum:["read","write","execute"],
         default:[]
    }
  },
  { timestamps: true }
);


export const userModel=mongoose.model("user",userSchema);