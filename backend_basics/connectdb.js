import { Env } from "./config.js";
import mongoose from "mongoose";
export default async function connectdb()
{
    mongoose.connect(Env.dbConnection,{
        maxPoolSize:10,
        // connectTimeoutMS:10000

    })
    console.log("Database connected successfully");

    mongoose.connection.on("connected",()=>{
        console.log("Mongodb connected")
    })
    mongoose.connection.on("err",(err)=>{
        console.error("Mongodb connection error:",err)
    })
    mongoose.connection.on("disconnected",()=>{
        console.log("Mongodb disconnected")
    })
    mongoose.connection.on("reconnected",()=>
    {
        console.log("Mongodb reconnected")
    })
}
