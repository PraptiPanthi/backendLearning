import AttendanceModel from "../models/attendancemodel.js";
import userModel from "../models/usermodel.js";

export async function createAttendance(){
    const {student,date,status}=req.body;
    if(!student || !date || !status){
        return res.status(400).json({message:"All field required"})
    }
    if (!["present", "absent"].includes(status)) {
        return res.status(400).json({message:"status must be present or absent"})
    }

    const studentUser=await userModel.findOne(student);
    if(!studentUser || !studentUser.role=="student"){
        return res.status(404).json({message:"student not found"})
    }
    const existing=await AttendanceModel.findOne({student,date})
    if(existing){
        return res.status(409).json({message:"Attendance already marked for today"})
    }
    const record=await AttendanceModel.create({
        student:student,
        date:date,
        status:status,
        markedBy:req.user._id
    })
    if(!record){
        return res.status(500).json({message:"Internal server eror"})
    }

    return res.status(201).json({message:"Attendance marked successfully",
        data:record
    })
}
  

export async function getMyAttendance(req,res){
    const records=AttendanceModel.findOne({student:req.user._id}).sort({date:-1})
    if(!record){
        return res.status(500).json({message:"Internal server error"})
    }

    return res.status(200).json({message:"Attendance fetched successfully",data:records})
}