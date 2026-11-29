import { model } from "mongoose";
import { productSchema } from "./productSchema.js";
import { jobSchema } from "./jobSchema.js";
import { userSchema } from "./userSchema.js";


export const Product = model("Product", productSchema);
export const Job = model("Job", jobSchema);
export const User = model("User", userSchema);


