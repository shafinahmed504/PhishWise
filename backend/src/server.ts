import { app } from "./app"
import dotenv from "dotenv"
import { connectToMongoDB } from "./database/db"
import { initDB } from "./database/initDB"
dotenv.config()

const port=process.env.PORT


const bootStrap=async ()=>{
    try {

       await app.listen(port,()=>{
            console.log(`server running on http://localhost:${port}`)
        })
       await connectToMongoDB()
       await initDB()

        
    } catch (error) {
        console.error(error)
        
    }
}

bootStrap()