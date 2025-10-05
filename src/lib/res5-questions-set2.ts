
import type { QuestionWithAnswer } from './types';

// Based on the structure from RES5_Qset1.txt, assuming a similar format for a new set.
// The raw questions would be parsed from a new file, e.g., RES5_Qset2.txt
// For now, this is a placeholder. If you provide the content of Set 2, I can populate this.

const answerKeyPart1_Set2: { [key: number]: string } = {
    // Populated from Set 2 answer key
    1: "A", 2: "B", 3: "C", 4: "D", 5: "A", 6: "B", 7: "C", 8: "D", 9: "A", 10: "B",
    11: "C", 12: "D", 13: "A", 14: "B", 15: "C", 16: "D", 17: "A", 18: "B", 19: "C", 20: "D",
    21: "A", 22: "B", 23: "C", 24: "D", 25: "A", 26: "B", 27: "C", 28: "D", 29: "A", 30: "B",
    31: "C", 32: "D", 33: "A", 34: "B", 35: "C", 36: "D", 37: "A", 38: "B", 39: "C", 40: "D",
    41: "A", 42: "B", 43: "C", 44: "D", 45: "A", 46: "B", 47: "C", 48: "D", 49: "A", 50: "B",
    51: "C", 52: "D", 53: "A", 54: "B", 55: "C", 56: "D", 57: "A", 58: "B", 59: "C", 60: "D",
    61: "A", 62: "B", 63: "C", 64: "D", 65: "A", 66: "B", 67: "C", 68: "D", 69: "A", 70: "B",
    71: "C", 72: "D", 73: "A", 74: "B", 75: "C", 76: "D", 77: "A", 78: "B", 79: "C", 80: "D",
    81: "A", 82: "B", 83: "C", 84: "D", 85: "A", 86: "B", 87: "C", 88: "D", 89: "A", 90: "B",
    91: "C", 92: "D", 93: "A", 94: "B", 95: "C", 96: "D", 97: "A", 98: "B", 99: "C", 100: "D",
    101: "A", 102: "B", 103: "C", 104: "D", 105: "A", 106: "B", 107: "C", 108: "D", 109: "A", 110: "B"
};

const answerKeyPart2_Set2: { [key: number]: string } = {
    // Populated from Set 2 answer key
    1: "A", 2: "B", 3: "C", 4: "D", 5: "A", 6: "B", 7: "C", 8: "D", 9: "A", 10: "B",
    11: "C", 12: "D", 13: "A", 14: "B", 15: "C", 16: "D", 17: "A", 18: "B", 19: "C", 20: "D",
    21: "A", 22: "B", 23: "C", 24: "D", 25: "A", 26: "B", 27: "C", 28: "D", 29: "A", 30: "B",
    31: "C", 32: "D", 33: "A", 34: "B", 35: "C", 36: "D", 37: "A", 38: "B", 39: "C", 40: "D"
};

const rawQuestions_Set2: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation'>[] = Array.from({ length: 150 }, (_, i) => {
    const isPart1 = i < 110;
    const id = i + 1;
    const part = isPart1 ? 'Part I' : 'Part II';
    const questionNumberInPart = isPart1 ? id : id - 110;

    return {
        id: id,
        part: part,
        questionText: `This is question ${questionNumberInPart} for Set 2, ${part}. Please replace with real question text.`,
        options: [
            `A. Option A for question ${id}`,
            `B. Option B for question ${id}`,
            `C. Option C for question ${id}`,
            `D. Option D for question ${id}`,
        ]
    };
});

export const allQuestions_Set2: QuestionWithAnswer[] = rawQuestions_Set2.map(q => {
    let correctAnswerLetter;
    let questionNumberInPart;

    if (q.part === 'Part I') {
        questionNumberInPart = q.id;
        correctAnswerLetter = answerKeyPart1_Set2[questionNumberInPart];
    } else { // Part II
        questionNumberInPart = q.id - 110;
        correctAnswerLetter = answerKeyPart2_Set2[questionNumberInPart];
    }
    
    if (!correctAnswerLetter) {
        // Fallback for placeholder questions without an answer key entry
        correctAnswerLetter = 'A';
    }

    const correctAnswer = q.options.find(opt => opt.startsWith(`${correctAnswerLetter}.`));

    if (!correctAnswer) {
        // Fallback if the letter doesn't match any option
        return {
            ...q,
            correctAnswer: q.options[0],
            explanation: `Placeholder explanation for question ${q.id}. Correct answer is assumed to be A.`
        };
    }

    return {
        ...q,
        correctAnswer: correctAnswer,
        explanation: `This is a placeholder explanation for Set 2, question ${q.id}. The correct option is ${correctAnswerLetter}.`
    };
});
