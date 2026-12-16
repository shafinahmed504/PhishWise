import { ObjectId } from "mongodb";
import { CreateChallengeInput, UpdateChallengeInput } from "../../types/challenge.types";
import { challenges } from "../../database/models/challenges.model";

const createChallenge = async(id:string,data:CreateChallengeInput) => {
   
    const challenge={
        ...data,
        createdBy:new ObjectId(id),
        createdAt:new Date(),
        updatedAt:new Date()

    }

    const result=await challenges.insertOne(challenge)
    return result
};
const getAllChallenges = async() => {
    const result=await challenges.find().toArray();
    return result;
};
const getChallengeById = async(challenge_id:string) => {
    const result=await challenges.findOne({
        _id:new ObjectId(challenge_id)
    })
    return result
};
const updateChallenge = async(userId:string,challenge_id:string,data:Partial<UpdateChallengeInput>) => {

    const challengeFound=await challenges.findOne({_id:new ObjectId(challenge_id)})

    if(!challengeFound) throw new Error("no challenge found")
        

    if(challengeFound.createdBy.toString()!==userId) throw new Error("You can only update the challenge that was created by you")

    const allowedFields = [
        "title",
        "category",
        "difficulty",
        "email",
        "correctAnswer",
        "clues",
        "explanation",
        "status"
    ];

    const filterData=Object.fromEntries(
        Object.entries(data).filter(([key])=>allowedFields.includes(key))
    )

    if (Object.keys(filterData).length === 0) {
        throw new Error("No valid data provided for update");
    }


    
    


    

    const result=await challenges.updateOne(
        {
            _id:new ObjectId(challenge_id)
        },
        {
            $set:{
                ...filterData,
                updatedAt:new Date()
            }
        }
    )

    return result
};
const deleteChallenge = async(userId:string,challenge_id:string) => {
    const challengeFound=await challenges.findOne({_id:new ObjectId(challenge_id)})

    if(!challengeFound) throw new Error("no challenge found")

    if(challengeFound.createdBy.toString()!==userId) throw new Error("You can only delete the challenge that was created by you")

    const result=await challenges.deleteOne({
        _id:new ObjectId(challenge_id)
    })
    return result;

};

export const challengesServices = {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
};