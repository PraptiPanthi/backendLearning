import express from "express";

import { Env } from "./src/config/envconfig.js";
import connectDb from "./src/config/dbconfig.js";
import userRouter from "./src/routes/userroutes.js";
import attendanceRoutes from "./src/routes/attendanceroutes.js";


const app=express();
app.use(express.json())
app.use("/user",userRouter);
app.use("/attendance",attendanceRoutes)

function startServer(){
    connectDb();
    app.listen(Env.port,()=>{
        console.log(`Server start running successfully on port ${Env.port}`)
    })
}

startServer();