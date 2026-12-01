import { Schema } from "mongoose";

export const courseSchema = Schema({
    name: {type:String, required:[true, "course name required"]},
    fee: {type:Number, required: [true, "is required"]},
    instructor: {type:String, required: [true, "is required"]},
    duration: {type:String, required: [true, "is required"]},
});