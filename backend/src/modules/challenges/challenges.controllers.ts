import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { challengesServices } from "./challenges.services";
import { sendResponse } from "../../shared/sendResponse";

const createChallenge = catchAsync(
    async(req:Request,res:Response)=>{
        const id=req.user._id;
    
        const data=req.body
        const result=await challengesServices.createChallenge(id,data)
        sendResponse(res,{
            httpStatusCode:201,
            success:true,
            message:"challenge created Successfully",
            data:result

        })
    }
);
const getAllChallenges = catchAsync(
    async (req: Request, res: Response) => {
        const result = await challengesServices.getAllChallenges();

        sendResponse(res, {
            httpStatusCode: 200,
            success: true,
            message: "Data retrieved successfully",
            data: result
        });
    }
);

const getChallengeById = catchAsync(
    async (req: Request, res: Response) => {
        const { id } = req.params;

        const result = await challengesServices.getChallengeById(id as string);

        sendResponse(res, {
            httpStatusCode: 200,
            success: true,
            message: "Challenge Found",
            data: result
        });
    }
);
const updateChallenge =catchAsync(
    async(req:Request,res:Response)=>{
        const userId=req.user._id
       
        const {id}=req.params
        const data=req.body
        
        const result=await challengesServices.updateChallenge(userId,id as string,data)
        sendResponse(res,{
            httpStatusCode:200,
            success:true,
            message:"updated successfully",
            data:result
        })
    }
)
const deleteChallenge = catchAsync(
    async(req:Request,res:Response)=>{
        const userId=req.user._id
        const {id}=req.params
       
        
        const result=await challengesServices.deleteChallenge(userId,id as string)
        sendResponse(res,{
            httpStatusCode:200,
            success:true,
            message:"deleted successfully",
            data:result
        })

    }
)

export const challengesControllers = {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
};