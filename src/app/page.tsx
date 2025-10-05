'use client';

import ExamView from '@/components/exam-view';
import { MOCK_QUESTIONS } from '@/lib/res5-mock-questions';
import { Zap } from 'lucide-react';

export type QuestionWithAnswer = (typeof MOCK_QUESTIONS)[0];

export default function Home() {
  const questions = MOCK_QUESTIONS;

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          RES5 Mock Exam
        </h1>
        <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
          <Zap className="w-5 h-5 mr-2" />
          Full Syllabus Audit (Corpus Size: {questions.length} Qs)
        </p>
      </header>
      <ExamView questions={questions} duration={180} />
    </main>
  );
}
