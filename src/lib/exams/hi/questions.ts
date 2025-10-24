
import type { QuestionWithAnswer, MatchingQuestion } from '../../types';
import { allQuestions_Set1 } from './hi-questions-set1';
import { allQuestions_Set2 } from './hi-questions-set2';
import { allQuestions_BossLevel } from './hi-questions-boss-level';

// A single export for all question sets.
export const questionSets: { [key: string]: QuestionWithAnswer[] } = {
  'Set 1': allQuestions_Set1,
  'Set 2': allQuestions_Set2,
  'Boss Level Mock': allQuestions_BossLevel,
};

export const matchingQuestionSets: { [key: string]: MatchingQuestion[] } = {};

export const textbookContent: string = '';
