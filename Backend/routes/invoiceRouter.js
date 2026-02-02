import express from "express";
import { clerkMiddleware } from "@clerk/express";
import { getInvoices,getInvoiceById,createInvoice,updateInvoiceById,deleteInvoiceById } from "../controllers/invoiceController.js";


const invoiceRouter = express.Router();
invoiceRouter.use(clerkMiddleware());
invoiceRouter.get("/", getInvoices);
invoiceRouter.get("/:id", getInvoiceById);
invoiceRouter.post("/", createInvoice);
invoiceRouter.put("/:id", updateInvoiceById);
invoiceRouter.delete("/:id", deleteInvoiceById);

export default invoiceRouter;