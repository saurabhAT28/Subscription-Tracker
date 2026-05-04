import userModel from "../models/userModel.js";

export const getUsers=async(req,res,next)=>{
    try {
        const users=await userModel.find();

        res.status(200).json({
            success:true,
            message: "Get all users",
            data:{
                users
            }
        });

    } catch (error) {
        next(error);
    }
}

export const getUser=async(req,res,next)=>{
    try {
        const user=await userModel.findById(req.params.id).select('-password');

        if (!user) {
            const error=new Error("User Not Found");
            error.statuscode=404;
            throw error;
        }

        res.status(200).json({
            success:true,
            message: "Get particular user",
            data:{
                user
            }
        });

    } catch (error) {
        next(error);
    }
}




