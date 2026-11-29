import { Schema } from "mongoose";

const userSchema = Schema({
    fullname: {type:String, required:[true, "Full name required"]},
    phone: {type:Number, required: [true, "is required"]},
    email: {type:String, required: [true, "is required"]},
    address: {type:String},
});