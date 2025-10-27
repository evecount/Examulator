
import type { QuestionWithAnswer, MatchingQuestion } from '../../types';
import { allQuestions_Set1 } from './m9a-questions-set1';

// All questions are now in a single pool.
export const questionSets: { [key: string]: QuestionWithAnswer[] } = {
  'boss-level': allQuestions_Set1,
};

export const matchingQuestionSets: { [key: string]: MatchingQuestion[] } = {};

export const textbookContent: string = '';
