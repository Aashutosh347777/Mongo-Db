import { Router } from "express";
import { Product } from "../schema/model.js";

export const productRoute = Router();

// .get(() => {
//     console.log("This is get method!");
// })

// .post( () => {
//     console.log("This is post method!");
// })

// .patch( () => {
//     console.log("This is update method!");
// })

// .delete( () => {
//     console.log("This is delete method!");
// })

// static route
// productRoute
// .route("/name")
// .get((req,res,next) => {
//     res.json("get");
// });

// // dynamic route
// productRoute
// .route("/:id")
// .get((req,res,next) => {
//     res.json("get2")
//     console.log(req.params)
// })

productRoute
.route("/")
.post( async(req, res, next) => {
    try{
        let result = await Product.create(req.body);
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
        let result = await Product.find({});
        res.json({
        sucess: true,
        message: "Product read sucessfully",
        result: result,
    }) 
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }

});

productRoute
.route("/:id")
.get( (req, res, next) => {})
.patch( (req, res, next) => {})
.delete( (req, res, next) => {});
