import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import { attemptServices } from "./attempt.services";
import { attemptInput } from "../../types/attempt.types";
import { ObjectId } from "mongodb";

const createAttempt = catchAsync(
    async (req: Request, res: Response) => {
        const challengeId=new ObjectId(req.params.id as string) ;
     
        const userId=req.user._id;
        const {answer}=req.body
        const data:attemptInput={
            userId,challengeId,answer
        }
        const result = await attemptServices.createAttempt(data);

        sendResponse(res, {
            httpStatusCode: 201,
            success: true,
            message: "attempt successful",
            data: result
        });
    }
);

const getAttempts = catchAsync(
    async (req: Request, res: Response) => {
        const result = await attemptServices.getAttempts();

        sendResponse(res, {
            httpStatusCode: 200,
            success: true,
            message: "attempts retrieved successfully",
            data: result
        });
    }
);

const getAttemptById = catchAsync(
    async (req: Request, res: Response) => {
        const result = await attemptServices.getAttemptById(req.params.id as string);

        sendResponse(res, {
            httpStatusCode: 200,
            success: true,
            message: "attempt retrieved successfully",
            data: result
        });
    }
);

const getAttemptsByUserId = catchAsync(
    async (req: Request, res: Response) => {
        const id=req.params.id
        const userId=new ObjectId(id as string)
        const result = await attemptServices.getAttemptsByUserId(userId);

        sendResponse(res, {
            httpStatusCode: 200,
            success: true,
            message: "user attempts retrieved successfully",
            data: result
        });
    }
);

export const attemptControllers = {
  createAttempt,
  getAttempts,
  getAttemptById,
  getAttemptsByUserId
};