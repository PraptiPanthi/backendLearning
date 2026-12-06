import {Router} from "express";
import { createTodo,getTodos,updateTodo,deleteTodo, getMyTodo } from "../controller/todocontroller.js";
import { authMiddleware } from "../middleware/authmiddleware.js";
const todoRoutes=Router();

todoRoutes.post("/",authMiddleware,createTodo)
todoRoutes.get("/getmy",authMiddleware,getMyTodo)
todoRoutes.get("/",authMiddleware,getTodos)
todoRoutes.patch("/:id",updateTodo)
todoRoutes.delete("/:id",deleteTodo)
export default todoRoutes;