
import type { QuestionWithAnswer } from '../../types';

// The answer key should map the question id to the correct option letter.
// e.g. { 1: 'A', 2: 'C', 3: 'D' }
const answerKeyPart1_Set1: { [key: number]: string } = {
    // Add Part 1 answers here
};

const answerKeyPart2_Set1: { [key: number]: string } = {
    // Add Part 2 answers here
};


// Paste the raw questions for Set 1 here.
const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation'>[] = [
  // Example Question:
  // {
  //   id: 1,
  //   part: 'Part I',
  //   questionText: 'This is a sample M9 question text...',
  //   options: [ 'A. Option 1', 'B. Option 2', 'C. Option 3', 'D. Option 4' ]
  // },
];


// This function combines the raw questions with the answer key to create the final question set.
export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    let correctAnswerLetter: string | undefined;
    let questionNumberInPart: number;

    if (q.part === 'Part I') {
        questionNumberInPart = q.id;
        correctAnswerLetter = answerKeyPart1_Set1[questionNumberInPart as keyof typeof answerKeyPart1_Set1];
    } else { // Part II
        // If your IDs continue from Part 1, you might need to adjust this.
        // E.g., if Part 1 has 100 questions, Part 2 starts at ID 101.
        // questionNumberInPart = q.id - 100; 
        questionNumberInPart = q.id; // Adjust if necessary
        correctAnswerLetter = answerKeyPart2_Set1[questionNumberInPart as keyof typeof answerKeyPart2_Set1];
    }
    
    if (!correctAnswerLetter) {
        correctAnswerLetter = 'A'; // Default fallback
    }

    const correctAnswer = q.options.find(opt => opt.startsWith(`${correctAnswerLetter}.`));
    
    // You can add explanations later if you wish.
    const explanation = `This is a placeholder explanation for Set 1, question ${q.id}. The correct option is ${correctAnswerLetter}.`

    if (!correctAnswer) {
        return {
            ...q,
            correctAnswer: q.options[0],
            explanation
        };
    }

    return {
        ...q,
        correctAnswer: correctAnswer,
        explanation
    };
});
