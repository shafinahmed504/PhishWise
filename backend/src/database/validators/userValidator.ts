// users
// - _id — MongoDB’s unique ID
// - name — learner or admin’s name
// - email — used to log in
// - passwordHash — securely hashed password
// - role — "learner" or "admin"
// - createdAt — account creation date
// - updatedAt — most recent account update



export const userValidator={
    $jsonSchema:{
        bsonType:"object",
        required:[
            "name",
            "email",
            "passwordHash",
            "role",
            "emailVerified",
      
            "createdAt",
            "updatedAt"
        ],
        properties:{
            name:{bsonType:"string"},
            email:{bsonType:"string"},
            passwordHash:{bsonType:"string"},
            role:{bsonType:"string"},
            emailVerified:{bsonType:"bool"},
            image:{bsonType:"string"},
            createdAt:{bsonType:"date"},
            updatedAt:{bsonType:"date"},
        }
    }
}