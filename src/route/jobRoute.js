import { Router } from "express";
import { Job } from "../schema/model.js"

export const jobRoute = Router();

jobRoute
.route("/")
// .post(() => {
//     res.json("Created Sucessfully");
// })

// .get( () => {
//     res.json("Read Sucessfully");
// })

// jobRoute
// // route("/:id")
// // .get( () => {
// //     res.json("Read Sucessfully");
// // })

// .patch( () => {
//     res.json("Updted Sucessfully");
// })

// .delete( () => {
//     res.json("Deleted Sucessfully!");
// })

.post( async(req, res, next) => {
    try{
        let result = await Job.create(req.body);
        res.status(200).json({
            success: true,
            message: "Proudct created successfully",
            result: result,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
})
.get( async(req, res, next) => {
    try {
        let result = await Job.find({});
        res.status(200).json({
        sucess: true,
        message: "Job read sucessfully",
        result: result,
    }) 
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }

});

jobRoute
.route("/:id")
.get( (req, res, next) => {})
.patch( (req, res, next) => {})
.delete( (req, res, next) => {});


