import express from "express"
import { 
    enhanceprofessionalSummary,
    enhanceJobDescription,
    uploadResume
} from "../controllers/aiController.js";

import Protect from "../middlewares/authMiddleware.js";

const aiRouter = express.Router();

aiRouter.post('/enhance-pro-sum', Protect, enhanceprofessionalSummary)
aiRouter.post('/enhance-pro-desc', Protect, enhanceJobDescription)
aiRouter.post('/upload-resume', Protect, uploadResume)

export default aiRouter