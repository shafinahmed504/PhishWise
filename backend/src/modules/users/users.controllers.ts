import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { userServices } from "./user.services";
import { sendResponse } from "../../shared/sendResponse";

const getUsers=catchAsync(
    async(req:Request,res:Response)=>{
        const result=await userServices.getUsers()
        sendResponse(res,{
            httpStatusCode:200,
            success:true,
            message:"users fetched successfully",
            data:result
        })
    }
)

const getUsersById = catchAsync(
  async (req: Request, res: Response) => {
  
    if (
      req.user.role === "learner" &&
      String(req.user._id) !== req.params.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only view your own details",
      })
    }

    const result = await userServices.getUserById(req.params.id as string)

    if (!result) {
  return res.status(404).json({
    success: false,
    message: "User not found",
  })
}


    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "user fetched successfully",
      data: result,
    })
  }
)

const deleteUserById = catchAsync(
  async (req: Request, res: Response) => {
    const requesterId = String(req.user._id)
    const targetId = req.params.id

    if (req.user.role === "learner" && requesterId !== targetId) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own account",
      })
    }

    const targetUser = await userServices.getUserById(targetId as string)

    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      })
    }

    if (
      req.user.role === "admin" &&
      targetUser.role === "admin" &&
      requesterId !== targetId
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot delete another admin",
      })
    }

    const result = await userServices.deleteUserById(targetId as string)

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "user deleted successfully",
      data: result,
    })
  }
)

const updateProfile = catchAsync(
  async (req: Request, res: Response) => {
    if (
      req.user.role === "learner" &&
      String(req.user._id) !== req.params.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own profile",
      })
    }

    const result = await userServices.updateProfile(
      req.params.id as string,
      req.body
    )
    if (result.matchedCount === 0) {
  return res.status(404).json({
    success: false,
    message: "User not found",
  })
}

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "profile updated successfully",
      data: result,
    })
  }
)


export const userControllers={
    getUsers,getUsersById,deleteUserById,updateProfile
}