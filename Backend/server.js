//all imp packages npm i bcryptjs body-parser cors dotenv express jsonwebtoken mongoose multer nodemon validator

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import 'dotenv/config';
import { clerkMiddleware } from '@clerk/express'
import { connectDB } from './config/db.js';
import path from 'path';
import invoiceRouter from './routes/invoiceRouter.js';
import aiinvoiceRouter from './routes/aiinvoiceRouter.js';
const app = express();


//middlewares

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json({ limit: '20mb' }));
app.use(clerkMiddleware());
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

//db
connectDB();

//routes
app.use('/uploads', express.static(path.join(process.cwd(), '/uploads')));
app.use('/api/invoices', invoiceRouter);
app.use('/api/ai', aiinvoiceRouter);

const PORT = 4000;

app.get('/', (req, res) => {
    res.send('AI Billing System Backend is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});