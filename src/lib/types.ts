
export type QuestionWithAnswer = {
    id: number;
    questionText: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
    part: 'Part I' | 'Part II' | 'M9A Exam Mastery';
    chapter: string;
};

export type AIGeneratedQuestion = {
    questionText: string;
    options: {
        text: string;
        isCorrect: boolean;
        explanation: string;
    }[];
}

export type MatchingQuestion = {
    id: string;
    notice: string;
    content: string;
    chapter: string;
};
