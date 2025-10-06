
import type { QuestionWithAnswer, MatchingQuestion } from '../../types';
import { allQuestions_Set2 } from './res5-questions-set2';
import { allQuestions_Set3, matchingQuestions_Set3 } from './res5-questions-set3';
import { allQuestions_Audit } from './res5-questions-audit';

// A single export for all question sets.
export const questionSets: { [key: string]: QuestionWithAnswer[] } = {
  'Coherence Audit': allQuestions_Audit,
  'Set 1': [], // This will be populated later
  'Set 2': allQuestions_Set2,
  'Set 3': allQuestions_Set3,
};

export const matchingQuestionSets: { [key: string]: MatchingQuestion[] } = {
    'Set 3': matchingQuestions_Set3,
}

export const textbookContent: string = ``; // This can be populated if needed
    
