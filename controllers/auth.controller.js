import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";

export const signUp=async(req,res,next)=>{
    const session=await mongoose.startSession();
    session.startTransaction();

    try {
        const {name,email,password}=req.body;

        // Check if user already exist
        const existingUser=await userModel.findOne({email});

        if (existingUser) {
            const error=new Error("User already exist");
            error.statusCode=409;
            throw error;
        }

        // Hash Password
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const newUser=await userModel.create([{name,email,password:hashedPassword}],{session});
        const token=jwt.sign({userId: newUser[0]._id},JWT_SECRET,{expiresIn:JWT_EXPIRES_IN});

        await session.commitTransaction();
        session.endSession();

        res.status(201).json({
            success:true,
            message: "User Created Successfully!",
            data:{
                token,
                user: newUser[0]
            }
        })

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
}

export const signIn=async(req,res,next)=>{
    try {
        const {email,password}=req.body;

        const user=await userModel.findOne({email});

        if (!user) {
            const error=new Error("User Not Found");
            error.statuscode=404;
            throw error;
        }

        const isPasswordValid=await bcrypt.compare(password,user.password);

        if (!isPasswordValid) {
            const error=new Error("Invalid Password");
            error.statuscode=401;
            throw error;
        }

        const token=jwt.sign({userId: user._id},JWT_SECRET,{expiresIn:JWT_EXPIRES_IN});
        
        res.status(201).json({
            success:true,
            message: "User Signed In Successfully!",
            data:{
                token,
                user
            }
        })

    } catch (error) {
        next(error);
    }
}
export const signOut=async(req,res,next)=>{

}