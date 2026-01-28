import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://Dhruvraj:Invoice@cluster0.1vdykvn.mongodb.net/Cluster0')
    .then(() => { console.log("MongoDB connected successfully"); })
}