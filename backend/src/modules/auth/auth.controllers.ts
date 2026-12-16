import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import { authServices } from "./auth.services";

const registerUser=catchAsync(
        async(req:Request,res:Response)=>{
            const payload=req.body
            const result=await authServices.registerUser(payload)

            sendResponse(res,{
                httpStatusCode:201,
                success:true,
                message:"registered successfull",
                data:result
            })

        }
    )



const loginUser=catchAsync(
    async(req:Request,res:Response)=>{
        const result=await authServices.loginUser(req.body)

        sendResponse(res,{
            httpStatusCode:200,
            success:true,
            message:"Logged in successfully",
            data:result
        })

    }
)

   





export const authControllers={
    registerUser,loginUser
}