import { createAttendance,getMyAttendance } from "../controllers/attendancecontroller.js";
import {Router} from "express";
import { authMiddleware } from "../middleware/authmiddleware.js";
const attendanceRoutes=Router();
attendanceRoutes.post("/",authMiddleware,createAttendance);
attendanceRoutes.get("/",authMiddleware,getMyAttendance);
export default attendanceRoutes;
