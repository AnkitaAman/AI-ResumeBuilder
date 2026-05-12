import express from "express"
import upload from "../configs/multer.js";
import protect from "../middlewares/authMiddleware.js";
import { createResume, deleteResume, getPublicResumeById, getResumeById, updateResume } from "../controllers/resumeController.js";



const resumeRouter = express.Router();

resumeRouter.post('/create',protect, createResume);
resumeRouter.put('/update', protect, upload.single('image'), updateResume);
resumeRouter.delete('/delete/:ResumeId', protect, deleteResume);
resumeRouter.get('/get/:ResumeId',protect,getResumeById);
resumeRouter.get('/public/:ResumeId',getPublicResumeById);

export default resumeRouter