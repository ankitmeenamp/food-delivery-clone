import mongoose from "mongoose";

export const connectDB = async()=>{
    await mongoose.connect('mongodb+srv://ankitmeenapc1:9928192628@cluster0.gfk1zkx.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}