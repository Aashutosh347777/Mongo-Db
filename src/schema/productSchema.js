import { Schema } from "mongoose";

export const productSchema = Schema({
    name: {type:String, required:[true, "is required name"]},
    price: {type:Number, required:[true, "is required price"]},
    quantity: {type:Number, required:[true,"is required quantity"]},
    color: {type:String},
})