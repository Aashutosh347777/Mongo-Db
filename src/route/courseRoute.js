import { Router } from "express";
import { course } from "../schema/model.js";


export const courseRoute = Router();

courseRoute
.route("/")

.post( async(req, res, next) => {

    try {
        let result = await course.create(req.body);
        res.status(200).json({
        sucess: true,
        message: "course created Successfully",
        result: result,
    });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
})
.get( async(req, res, next) => {
    try {
        let result = await course.find({});
        res.status(200).json({
        sucess: true,
        message: "course read sucessfully",
        result: result,
    }) 
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }

});



courseRoute
.route("/:id")
.get( async(req, res, next) => {
    try {
        let result = await course.findById(req.params.id);
        res.json.status(200)({
        sucess: true,
        message: "course read sucessfully",
        result: result,
    }) 
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
})
.patch(async(req, res, next) => {
    try{
        let result = await course.findByIdAndUpdate(req.params.id, req.body,{
            new: true,
        });
        res.status(200).json({
            success: true,
            message: "course Updated successfully.",
            result: result,
        });
    }
    catch (error){
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
})
.delete( async(req, res, next) => {
    try{
        let result = await course.findByandDelete(req.params.id);
        res.status(200).json({
            success: true,
            message: "course Deleted Successfully",
            result: result,
        });
    }catch (error){
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

