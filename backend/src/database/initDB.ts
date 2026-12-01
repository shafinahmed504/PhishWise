import { db } from "./db";
import { attemptValidator } from "./validators/attemptValidator";
import { challengeValidator } from "./validators/challengeValidator";
import { userValidator } from "./validators/userValidator";

export async function initDB() {

    const collections=[
        {name:"users",validator:userValidator},
        {name:"challenges",validator:challengeValidator},
        {name:"attempts",validator:attemptValidator},
    ]

    for(const{name,validator}of collections){
        const existing=await db.listCollections({name}).toArray();

        if(existing.length===0){
            await db.createCollection(name,{
            validator,
            validationLevel: "moderate",
            validationAction: "error"

            })
        }
        else{
            await db.command({
                collMod:name,
                validator,
                validationLevel:"moderate",
                validationAction:"error"
            })

        }
    }
      await db.collection("users").createIndex(
    { email: 1 },
    { unique: true }
  );
   
    
}