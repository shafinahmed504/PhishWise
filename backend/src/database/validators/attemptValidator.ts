export const attemptValidator = {
  $jsonSchema: {
    bsonType: "object",
    required: [
      "userId",
      "challengeId",
      "answer",
      "isCorrect",
      "attemptedAt"
    ],
    properties: {
      userId: {
        bsonType: "objectId"
      },
      challengeId: {
        bsonType: "objectId"
      },
      answer: {
        bsonType: "string",
        enum: ["phishing", "legitimate"]
      },
      isCorrect: {
        bsonType: "bool"
      },
      attemptedAt: {
        bsonType: "date"
      }
    }
  }
};