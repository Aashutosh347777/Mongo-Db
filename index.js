// Make backend using express and export a port

import express from "express";
import { firstRoute } from "./src/route/firstRoute.js";
import { productRoute } from "./src/route/productRoute.js";
import { userRoute } from "./src/route/userRoute.js";
import { json } from "express";
import { jobRoute } from "./src/route/jobRoute.js";
import { connecttodb } from "./src/connecttodb.js";
import { courseRoute } from "./src/route/courseRoute.js";

const app = express();

// listen port
app.listen(8000,() => {
    connecttodb()
    console.log("Listening at 8000 ):");
}
);

app.use(json()) // make backend capable of taking json data

app.use(firstRoute);
app.use("/product",productRoute);
app.use("/user",userRoute);
app.use("/job",jobRoute);
app.use("/course",courseRoute);