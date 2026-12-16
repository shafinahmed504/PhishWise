export type CreateChallengeInput = {
    title: string;
    category: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    email: {
        sender: string;
        subject: string;
        message: string;
    };
    correctAnswer: "phishing" | "legitimate";
    clues: string[];
    explanation: string;
    status: "draft" | "published" | "archived";
};

export type UpdateChallengeInput={
    title:string,
    category:string,
    difficulty:"beginner" | "intermediate" | "advanced";
        email: {
        sender: string;
        subject: string;
        message: string;
    };
    correctAnswer: "phishing" | "legitimate";
    clues: string[];
    explanation: string;
    status: "draft" | "published" | "archived";

}