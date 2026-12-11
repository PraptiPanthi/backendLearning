import dotenv from "dotenv";
dotenv.config();
export const Env={
    dbConnection:process.env.MONGO_DB_CONNECTION
}