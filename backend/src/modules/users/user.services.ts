import { ObjectId } from "mongodb";
import { users } from "../../database/models/users.model"

const getUsers=async()=>{
    const result=await users.find().toArray();
    return result;
}


const getUserById = async (id: string) => {
  if (!ObjectId.isValid(id)) {
    throw new Error("Invalid user ID")
  }

  return users.findOne(
    { _id: new ObjectId(id) },
    { projection: { passwordHash: 0 } }
  )
}

const deleteUserById = async (id: string) => {
  if (!ObjectId.isValid(id)) {
    throw new Error("Invalid user ID")
  }

  return users.deleteOne({ _id: new ObjectId(id) })
}

const updateProfile = async (
  id: string,
  data: { name?: string; image?: string | null }
) => {
  const updateData: { name?: string; image?: string | null; updatedAt: Date } = {
    updatedAt: new Date(),
  }

  if (data.name !== undefined) updateData.name = data.name
  if (data.image !== undefined) updateData.image = data.image

  return users.updateOne(
    { _id: new ObjectId(id) },
    { $set: updateData }
  )
}





export const userServices={
    getUsers,getUserById,deleteUserById,updateProfile
}