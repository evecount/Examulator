'use client';

import ExamView from '@/components/exam-view';
import { PART_ONE_QUESTIONS, PART_TWO_QUESTIONS } from '@/lib/res5-mock-questions';
import { Zap } from 'lucide-react';

export type QuestionWithAnswer = (typeof PART_ONE_QUESTIONS)[0];

export default function Home() {
  const allQuestions = [...PART_ONE_QUESTIONS, ...PART_TWO_QUESTIONS];

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          RES5 Mock Exam
        </h1>
        <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
          <Zap className="w-5 h-5 mr-2" />
          Full Syllabus Audit (Corpus Size: {allQuestions.length} Qs)
        </p>
      </header>
      <ExamView 
        partOneQuestions={PART_ONE_QUESTIONS}
        partTwoQuestions={PART_TWO_QUESTIONS}
        duration={180} 
      />
    </main>
  );
}
