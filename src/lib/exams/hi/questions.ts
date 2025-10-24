
import type { QuestionWithAnswer, MatchingQuestion } from '../../types';
import { allQuestions_Set1 } from './hi-questions-set1';
import { allQuestions_Set2 } from './hi-questions-set2';

// A single export for all question sets.
export const questionSets: { [key: string]: QuestionWithAnswer[] } = {
  'Set 1': allQuestions_Set1,
  'Set 2': allQuestions_Set2,
};

export const matchingQuestionSets: { [key: string]: MatchingQuestion[] } = {};

export const textbookContent: string = '';
