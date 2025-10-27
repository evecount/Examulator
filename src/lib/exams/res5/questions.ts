
import type { QuestionWithAnswer, MatchingQuestion } from '../../types';
import { allQuestions_Set1 } from './res5-questions-set1';
import { allQuestions_Set2 } from './res5-questions-set2';
import { allQuestions_Set3, matchingQuestions_Set3 } from './res5-questions-set3';
import { allQuestions_Audit } from './res5-questions-audit';
import { textbookContent } from './res5-textbook';

// Combine all question sets into one large "Boss Level" pool.
const allQuestions = [
  ...allQuestions_Set1,
  ...allQuestions_Set2,
  ...allQuestions_Set3,
  ...allQuestions_Audit,
];

// A single export for all question sets.
export const questionSets: { [key: string]: QuestionWithAnswer[] } = {
  'boss-level': allQuestions,
};

export const matchingQuestionSets: { [key: string]: MatchingQuestion[] } = {
    'boss-level': matchingQuestions_Set3,
}

export { textbookContent };
