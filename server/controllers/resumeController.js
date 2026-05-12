import imagekit from "../configs/imagekit.js";
import Resume from "../models/Resume.js";
import fs from "fs";

// controller for creating a new resume

// POST: /api/resumes/create
export const createResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { title } = req.body;

        // create new resume
        const newResume = await Resume.create({ userId, title });

        // return success message
        return res.status(201).json({
            message: 'Resume created successfully',
            resume: newResume
        });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// controller for deleting a resume
// DELETE: /api/resume/delete
export const deleteResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { ResumeId } = req.params;

        await Resume.findOneAndDelete({ userId, _id: ResumeId });

        // return success message
        return res.status(200).json({
            message: 'Resume deleted successfully'
        });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// get user resume by id
// GET: /api/resumes/get
export const getResumeById = async (req, res) => {
    try {
        const userId = req.userId;
        const { ResumeId } = req.params;

        const resume = await Resume.findOne({ userId, _id: ResumeId });

        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }

        // remove unwanted fields
        resume.__v = undefined;
        resume.createdAt = undefined;
        resume.updatedAt = undefined;

        return res.status(200).json({ resume });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

//get resume by id public
// GET: /api/resumes/public/:id
export const getPublicResumeById = async (req, res) => {
    try {
        const { ResumeId } = req.params;
        const resume = await Resume.findOne({ _id: ResumeId, public: true });

        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }

        return res.status(200).json({ resume });

    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

//controller for updating a resume
// PUT: /api/resumes/update/:id
export const updateResume = async (req, res) => {   
    try {

        const userId = req.userId;

        const { ResumeId, resumeData, removeBackground } = req.body

        const image = req.file;

        let resumeDataCopy;
        if(typeof resumeData === 'string'){
            resumeDataCopy = JSON.parse(resumeData)
        }
        else{
            resumeDataCopy = structuredClone(resumeData)
        }

        if(image){

           const imageBuffer = fs.createReadStream(image.path)

            const response = await imagekit.files.upload({
                file: imageBuffer,
                fileName: 'resume.png',
                folder: 'user-resume',
                transformation: {
                    pre: 'w-300,h-300,fo-face,z-0.75' + (removeBackground ? ',e-bgremove' : '')
                }
            });

            resumeDataCopy.personal_info.image = response.url;

        }

      const resume = await Resume.findOneAndUpdate(
        { userId, _id: ResumeId },
        resumeDataCopy,
        { new: true }
      )

      return res.status(200).json({message: 'saved successfully', resume})

    } catch (error) {

      return res.status(400).json({ message: error.message })

    }
}