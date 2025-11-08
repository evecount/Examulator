
import type { QuestionWithAnswer } from '../../types';
import { rawQuestions_Set3 } from './res5-questions-set3';

const answerKeyPart1_Set3: { [key: number]: string } = {
    // ... (content remains the same)
};

const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
    // ... (content remains the same)
];

// Copying content from rawQuestions_Set3 to rawQuestions_Set1
rawQuestions_Set3.forEach(q => {
    // A simple way to find if the question is already there to avoid duplicates
    if (!rawQuestions_Set1.find(rq => rq.id === q.id && rq.part === q.part)) {
        rawQuestions_Set1.push(q);
    }
});


export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    const answerInfo = answerKeyPart1_Set3[q.id as keyof typeof answerKeyPart1_Set3];

    if (!answerInfo) {
        // Fallback for missing answer key entry
        return {
            ...q,
            part: q.part as 'Part I' | 'Part II',
            chapter: 'TBD', // Placeholder for now
            correctAnswer: q.options[0],
            explanation: "Placeholder explanation."
        };
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${answerInfo}.`));
    
    return {
        ...q,
        part: q.part as 'Part I' | 'Part II',
        chapter: 'TBD', // Placeholder for now
        correctAnswer: correctOption || q.options[0],
        explanation: 'Placeholder explanation.'
    };
});
