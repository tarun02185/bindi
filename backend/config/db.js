import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://tarun02185:oT886qfJNfRebquW@cluster0.02kzr.mongodb.net/bindi').then(()=>console.log("DB Connected"));
}

