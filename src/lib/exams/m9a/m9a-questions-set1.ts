
import type { QuestionWithAnswer } from '../../types';

// The answer key should map the question id to the correct option letter.
const answerKeyPart1_Set1: { [key: number]: string } = {};
const answerKeyPart2_Set1: { [key: number]: string } = {};


// Paste the raw questions for Set 1 here.
const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation'>[] = [];


// This function combines the raw questions with the answer key to create the final question set.
export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    let correctAnswerLetter: string | undefined;

    if (q.part === 'Part I') {
        correctAnswerLetter = answerKeyPart1_Set1[q.id];
    } else { // Part II
        correctAnswerLetter = answerKeyPart2_Set1[q.id];
    }

    if (!correctAnswerLetter) {
        // Fallback for placeholder questions without an answer key entry
        correctAnswerLetter = 'A';
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${correctAnswerLetter}.`));

    // A placeholder explanation
    const explanation = `This is a placeholder explanation for M9A Set 1, question ${q.id}. The correct option is ${correctAnswerLetter}.`;

    if (!correctOption) {
        // Fallback if the letter doesn't match any option
        return {
            ...q,
            correctAnswer: q.options[0],
            explanation
        };
    }

    return {
        ...q,
        correctAnswer: correctOption,
        explanation
    };
});
