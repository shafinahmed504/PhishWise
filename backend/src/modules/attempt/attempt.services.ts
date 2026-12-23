import { ObjectId } from "mongodb";
import { challenges } from "../../database/models/challenges.model";
import { attemptInput } from "../../types/attempt.types";
import { attempts } from "../../database/models/attempts.model";

const createAttempt = async(attemptInputData:attemptInput) => {
    const{userId,challengeId,answer}=attemptInputData

    const challenge=await challenges.findOne({_id:challengeId})
    if(!challenge)throw new Error("Challenge not found")
    const correctAnswer=challenge.correctAnswer
    
    const isCorrect:boolean=correctAnswer===answer

    const attemptData = {
    userId: new ObjectId(userId),
    challengeId: new ObjectId(challengeId),
    answer,
    isCorrect,
    attemptedAt: new Date()
};
   const result=await attempts.insertOne(attemptData)

   return {
    attemptId: result.insertedId,
    answer,
    isCorrect,
    explanation: challenge.explanation
};

};

const getAttempts = async() => {

    return await attempts.find().toArray()
};


const getAttemptById = async(attemptId:string) => {
    const result=await attempts.findOne({_id:new ObjectId(attemptId)})
    return result
};

const getAttemptsByUserId = async(userId:ObjectId) => {
    
    const result=await attempts.find({userId}).toArray()
    return result
};

export const attemptServices = {
  createAttempt,
  getAttempts,
  getAttemptById,
  getAttemptsByUserId
};