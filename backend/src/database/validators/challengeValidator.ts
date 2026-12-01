


export const challengeValidator={
    $jsonSchema:{
        bsonType:"object",
        required:[
            "title",
            "category",
            "difficulty",
            "email",
            "correctAnswer",
            "clues",
            "explanation",
            "status",
            "createdBy",
            "createdAt",
            "updatedAt"
        ],
        properties:{
            title:{bsonType:"string"},
            category:{bsonType:"string"},
            difficulty:{
            bsonType:"string",
            enum:["beginner","intermediate","advanced"]
        },
            email:{
                bsonType:"object",
                required:["sender","subject","message"],
                properties:{
                    sender:{bsonType:"string"},
                    subject:{bsonType:"string"},
                    message:{bsonType:"string"}
                }
            },
            correctAnswer:{
            bsonType:"string",
            enum:["phishing","legitimate"]
        },
            clues:{
                bsonType:"array",
                items:{bsonType:"string"}

            },
            explanation:{bsonType:"string"},
            status:{
            bsonType:"string",
                
            enum:["draft", "published", "archived"]
        },
            createdBy:{bsonType:"objectId"},
            createdAt:{bsonType:"date"},
            updatedAt:{bsonType:"date"}

        }
    }
}