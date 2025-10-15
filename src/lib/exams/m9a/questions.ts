
import type { QuestionWithAnswer, MatchingQuestion } from '../../types';
import { allQuestions_Set1 } from './m9a-questions-set1';

// A single export for all question sets.
export const questionSets: { [key: string]: QuestionWithAnswer[] } = {
  'M9A Exam Mastery': allQuestions_Set1,
};

export const matchingQuestionSets: { [key: string]: MatchingQuestion[] } = {};

export const textbookContent: string = '';
