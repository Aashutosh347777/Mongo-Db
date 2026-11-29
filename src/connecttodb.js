import mongoose from "mongoose";

export const connecttodb = async () => {
    mongoose.connect("mongodb://localhost:27017")
}