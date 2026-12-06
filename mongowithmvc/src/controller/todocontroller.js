import TodoModel from "../model/tomodel.js";
export async function createTodo(req,res){
const data=req.body;
if(!data.title || !data.notes){
    return res.status(400).json({message:"Title and notes are required"})
}
const updateTitle=`WRC:${data.title}`;
const todo=await TodoModel.create({
    title:updateTitle,
    notes:data.notes,
    userId:req.user._id
})
if(!todo){
    return res.status(500).json({message:"Internal server error"})

}
return res.status(201).json({
    message:"Todo created successfully",
    data:todo
})

}

export async function getMyTodo(req,res){
    const todo=await TodoModel.find({userId:req.user._id}).populate("userId");
  if(!todo){
    return res.status(401).json({message:"Invalid id"})
  }
  return res.status(200).json({
    message:"Todo fetched successfully",
    data:todo
  })
}
export async function getTodos(req,res){
    const todo=await TodoModel.find();
    return res.status(200).json({message:"Todo fetched successfully",
        data:todo
    })
}

export async function updateTodo(req,res){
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
    return res.status(404).json({message:"Todo not found"})
}
return res.status(200).json({
    message:"Todo updated successfully",
    data:todo
})
}


export async function deleteTodo(req,res){
const todoId=req.params;
const todo=await TodoModel.findOneAndDelete({
    _id:todoId.id
})

if(!todo){
    return res.status(404).json({message:"Todo not found"})
}

return res.status(200).json({
    message:"Todo deleted successfully"
})
}