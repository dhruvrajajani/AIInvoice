import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
    id: { type: String, required: true },
    description: { type: String, required: true },
    qty: { type: Number, required: true },
    unitprice: { type: Number, required: true }
},
{ _id : false});

const InvoiceSchema = new mongoose.Schema({
    owner: { type: String, required: true, index: true },
    //it is clerk user id
    invoiceNumber: { type: String, required: true, index: true },
    issueDate: { type: String, required: true },
    dueDate: { type: String, default: '' },

    //Business info
    fromBusinessName: { type: String, default: "" },
    fromEmail: { type: String, default: "" },
    fromAddress: { type: String, default: "" },
    fromPhone: { type: String, default: "" },
    fromGst: { type: String, default: "" },

     // Client info
    client: {
      name: { type: String, default: "" },
      email: { type: String, default: "" },
      address: { type: String, default: "" },
      phone: { type: String, default: "" },
    },

    items: { type: [ItemSchema], default: [] },

    currency: { type: String, default: "INR" },
    status: { type: String, enum: ["draft", "unpaid", "paid", "overdue"], default: "draft" },

    // For assests handling
    logoDataUrl: { type: String, default: null },
    stampDataUrl: { type: String, default: null },
    signatureDataUrl: { type: String, default: null },

    signatureName: { type: String, default: "" },
    signatureTitle: { type: String, default: "" },

    taxPercent: { type: Number, default: 18 },

    subtotal: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
},
{ timestamps: true });

const Invoice = mongoose.models.Invoice || mongoose.model("Invoice", InvoiceSchema);
export default Invoice;