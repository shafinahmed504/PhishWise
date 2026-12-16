import bcrypt from "bcrypt"
import { users } from "../../database/models/users.model"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()



interface IPayload{
    name:string,
    email:string,
    password:string
}
interface Ilogin{
    email:string,
    password:string
}



const registerUser=async(payload:IPayload)=>{
    const{name,email,password}=payload
    
    const passwordHash=await bcrypt.hash(password as string,10)

    const user={
        name,
        email,
        passwordHash,
        role:"learner",
        emailVerified:false,
        createdAt:new Date(),
        updatedAt:new Date()
        
    }

    const result=await users.insertOne(user)
    return result

    
}

const loginUser=async(payload:Ilogin)=>{
    const {email,password}=payload
    const User=await users.findOne({email})
    if(!User){
        throw new Error("User not Found!!!")
    }

    const passwordHash=await User.passwordHash

    const match=await bcrypt.compare(password,passwordHash);

    if(!match) throw new Error("Wrong credentials")
    
    const token=await jwt.sign({_id:User._id,name:User.name,email:User.email,role:User.role},process.env.JWT_SECRET as string,{expiresIn:"7d"})

    const responseUser=User
    delete responseUser.passwordHash


    return{responseUser,token}
}





export const authServices={
    registerUser,loginUser
}