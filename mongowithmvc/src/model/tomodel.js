import mongoose from "mongoose";
const todoSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    notes:{
        type:String
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"userf",
        required:true
    }
    },{
    
    timestamps:true
})

const TodoModel=mongoose.model("todof",todoSchema);
export default TodoModel;