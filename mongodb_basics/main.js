import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();


const app=express();
app.use(express.json());
const dbConnectionString=process.env.MONGODB_CONNECTION_STRING;



const todoSchema =new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    notes:{
        type:String,
    }
},{
    timestamps:true
});



const TodoModel=mongoose.model("todo",todoSchema);

app.post("/todo",async(req,res)=>{
const data=req.body;
if(!data.title || !data.notes){
    return res.status(400).json({
        message:"Title and notes are required"
    });
}
const UpdateTitle=`WRC:${data.title}`;

const todo =await TodoModel.create({
    title:UpdateTitle,
    notes:data.notes
})


if(!todo){
    return res.status(500).json({message:"Internal server error"});
}

return res.status(200).json({
    message:"Todo created successfully",
    data:todo
    
    });


});




app.get("/todo",async (req,res)=>{
    
        const todo=await TodoModel.find();
            return res.status(200).json({
                message:"Todo fetched successfully",
                data:todo
            })
        
    
})




app.patch("/todo/:id",async(req,res)=>{

    const data=req.body;
    const todoId=req.params;

    const todo=await TodoModel.findOneAndUpdate({
        _id:todoId.id
    },
{
    notes:data.notes
},{
    returnDocument:"after"
}
)

if(!todo){
    return res.status(404).json({message:"Todo not found"});
}
return res.status(200).json(
    {
        message:"Todo updates successfully",
        data:todo
    }
)
})




app.delete("/todo/:id",async(req,res)=>{
    const todoId=req.params;
    const todo=await TodoModel.findByIdAndDelete(todoId.id);

    if(!todo)
    {
        return res.status(404).json({message:"Todo not found"});

        
    }

    return res.status(200).json({message:"Todo deleted successfully"})
})















function connectDb()
{
    mongoose.connect(dbConnectionString);
    console.log("Database connected successfully");
}
connectDb();
const PORT=process.env.PORT || 3000;

app.listen(PORT,()=>
{
console.log(`server running successfully on port ${PORT}`);
});
