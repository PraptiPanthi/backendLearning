import mongoose from "mongoose"
const taskSchema = new mongoose.Schema(
  {
   title:{
    type:String
   },
   status:{
    type:String,
    enum:["pending","inprogress","completed"],
    default:"inprogress"
   },
   priority:{
    type:Number
   },
   tags:{
    type:String,
    enum:["urgent","low-priority"],
    default:"low-priority"
   },
   assignee:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"auser",
    required:true
   }
  },
  { timestamps: true }
);

export const taskModel=mongoose.model("atask",taskSchema)