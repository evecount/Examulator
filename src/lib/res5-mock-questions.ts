'use client';

export type QuestionWithAnswer = {
    id: number;
    questionText: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
    part?: string;
};
