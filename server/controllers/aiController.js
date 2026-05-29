// controler for enhancing a resume's profssional summary 
//POST: /aapi/i/enhance-pro-sum

import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";

export const enhanceprofessionalSummary = async (req, res) => {
    try {
        const { userContent } = req.body;

        if(!userContent){
            return res.status(400).json({ message: 'missing required field' })
        }

       const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                {
                    role: "system",
                    content: `You are an expert in resume writing.
                    your task is to enhance the ProfessionalSummary of the resumeRouter. The summary should be 1-2 sentences also highlighting 
                    key Skills, experience, and career objectives. Make it compelling and ATS-friendly and only return text no options or anything else.`
                },
                {
                    role: "user",
                    content: userContent,
                },
            ],
        })

        const enhancedContent = response.choices[0].message.content;
        return res.status(200).json({enhancedContent})

    } catch (error) {
        return res.status(400).json({message: error.message})
    }
}


// controller for enhancing job description
//POST: /api/ai/enhance-pro-desc

export const enhanceJobDescription = async (req, res) => {
    try {

        const { userContent } = req.body;

        if(!userContent){
            return res.status(400).json({ message: 'missing required field' })
        }

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                {
                    role: "system",
                    content: `You are an expert resume writer.
                    Your task is to enhance the job description professionally.
                    Make it ATS-friendly, concise, achievement-oriented and impactful.
                    Only return the enhanced text and nothing else.`
                },
                {
                    role: "user",
                    content: userContent,
                },
            ],
        })

        const enhancedContent = response.choices[0].message.content;

        return res.status(200).json({ enhancedContent })

    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}


// controller for uploading a resume to the database
//POST: /api/ai/upload-resume

export const uploadResume = async (req, res) => {
    try {

        const {resumeText, title} = req.body;
        const userId = req.userId; 
       
        if(!resumeText){
            return res.status(400).json({message:'missing required fields'})
        }
        
        const systemPrompt = "you are an expert AI agent to extract data from resume."

        const userPrompt = `
        extract data from this resume: ${resumeText}

        provide data in the following JSON format with no additional text before or after:

        {
            professional_summary: { type: String,default: ''},
            skills: [{type: String }],
            personal_info: {
                image: {type: String,default: ''},
                full_name: {type: String,default:''},
                profession: {type: String, default: ''},
                email: {type: String,default:'' },
                phone: {type: String,default: ''},
                location: {type: String,default: ''},
                linkedin: {type: String,default: ''},
                website: {type: String,default: ''},
            },
            experience: [
                {
                    company: {type: String},
                    position: {type: String},
                    start_data: {type: String},
                    end_date: {type: String},
                    description: {type: String},
                    is_current: {type: Boolean},
                }
            ],
            projest: [
                {
                    name: {type: String},
                    type: {type: String},
                    link: {type: String},
                    description: {type: String},
                }  
            ],
            education: [
                {
                    institution: {type: String},
                    degree: {type: String},
                    field: {type: String},
                    gradution_date: {type: String},
                    gpa: {type: String},
                }
            ]
        }
        `

       const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: "user",
                    content: userPrompt,
                },
            ],
            response_format: {type: `json_object`}
        })

        const extractedData = response.choices[0].message.content;
        const parsedData = JSON.parse(extractedData)

        const newResume = await Resume.create({
            userId,
            title,
            ...parsedData
        })

        res.json({resumeId: newResume._id})

    } catch (error) {
        return res.status(400).json({message: error.message})
    }
}
