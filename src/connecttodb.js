import mongoose from "mongoose";

export const connecttodb = async () => {
    try {
          mongoose.connect("mongodb://localhost:27017/ai")
          console.log("connected successfully.")
        
    } catch (error) {
        console.log(error.message)
        
    
    }
 
}