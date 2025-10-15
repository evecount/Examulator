import type { Timestamp } from 'firebase/firestore';

export type QuestionWithAnswer = {
    id: number;
    questionText: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
    part: 'Part I' | 'Part II' | 'M9A Exam Mastery';
};

export type MatchingQuestion = {
    id: string;
    notice: string;
    content: string;
    chapter: string;
};

export interface ExamResult {
  id?: string;
  userId: string;
  examId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  partName: string;
  completedAt: Timestamp;
}
