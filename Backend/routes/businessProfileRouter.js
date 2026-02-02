import express from 'express';
import { createBusinessProfile, updateBusinessProfile } from '../controllers/businessProfileController.js';
import multer from 'multer';
import { clerkMiddleware } from '@clerk/express';
import path from 'path'
import e from 'express';

const businessProfileRouter = express.Router();
businessProfileRouter.use(clerkMiddleware());

//multer setup for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
        cb(null, path.join(process.cwd(), 'uploads'));
    },
    filename: (req, file, cb) =>{
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, `business-${unique}${ext}`);
    }
});
const upload = multer({ storage: storage });

//create
businessProfileRouter.post('/', upload.fields([
    { name: 'logoName', maxCount: 1 },
    { name: 'stampName', maxCount: 1 },
    { name: 'signatureNameMeta', maxCount: 1 },
]), createBusinessProfile);

//to update
businessProfileRouter.put('/:id', upload.fields([
    { name: 'logoName', maxCount: 1 },
    { name: 'stampName', maxCount: 1 },
    { name: 'signatureNameMeta', maxCount: 1 },
]), updateBusinessProfile); 
businessProfileRouter.get('/me', getMyBusinessProfile);

export default businessProfileRouter;