import mongoose from "mongoose";
import { Env } from "./envconfig.js";

function connectDb()
{
mongoose.connect(Env.dbConnectionString)
mongoose.connection.on("disconnected",()=>
{console.log("Mongodb disconnected")})

mongoose.connection.on("connected",()=>{
    console.log("Mongodb connected")
})
}

export default connectDb;