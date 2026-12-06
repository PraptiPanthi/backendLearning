import express from "express";
import { Env } from "./src/config/envconfig.js";
import connectDb from "./src/config/dbconfig.js";
import todoRoutes from "./src/routes/todoroutes.js";
import userRouter from "./src/routes/userroutes.js";

const app=express();
app.use(express.json())
app.use("/todo",todoRoutes)
app.use("/user",userRouter);

// TodoModel.init().catch(err => console.error("Model init error:", err));
function startServer(){
    connectDb();
    app.listen(Env.port,()=>{
        console.log(`Server start running successfully on port ${Env.port}`)
    })
}

startServer();