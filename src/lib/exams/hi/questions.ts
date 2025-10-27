
import type { QuestionWithAnswer, MatchingQuestion } from '../../types';
import { allQuestions_Set1 } from './hi-questions-set1';
import { allQuestions_Set2 } from './hi-questions-set2';
import { allQuestions_BossLevel } from './hi-questions-boss-level';

// Combine all question sets into one large "Boss Level" pool.
const allQuestions = [
  ...allQuestions_Set1,
  ...allQuestions_Set2,
  ...allQuestions_BossLevel,
];

// A single export for all question sets.
export const questionSets: { [key: string]: QuestionWithAnswer[] } = {
  'boss-level': allQuestions,
};

export const matchingQuestionSets: { [key: string]: MatchingQuestion[] } = {};

export const textbookContent: string = '';
