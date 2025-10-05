'use client';

import { useState } from 'react';
import ExamView from '@/components/exam-view';
import type { QuestionWithAnswer } from '@/lib/types';
import { BrainCircuit } from 'lucide-react';
import ExamSelection from '@/components/exam-selection';
import { allQuestions } from '@/lib/res5-questions';
import { textbookContent } from '@/lib/res5-questions';

export default function Home() {
  const [examState, setExamState] = useState<{
    questions: QuestionWithAnswer[];
    part: 'Part I' | 'Part II';
  } | null>(null);

  const handleStartExam = (part: 'Part I' | 'Part II') => {
    const questionsForPart = allQuestions.filter(q => q.part === part);
    setExamState({ questions: questionsForPart, part });
  };
  
  const handleGoBack = () => {
    setExamState(null);
  };
  
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          RES5 Mock Exam
        </h1>
        <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
          <BrainCircuit className="w-5 h-5 mr-2" />
          A digital version of your mock exam.
        </p>
      </header>

      {examState ? (
        <ExamView
          partName={examState.part}
          questions={examState.questions}
          duration={examState.part === 'Part I' ? 90 : 45} // 110 questions -> ~90 mins, 40 questions -> ~33 mins, round to 45
          onGoBack={handleGoBack}
          textbookContent={textbookContent}
        />
      ) : (
         <ExamSelection 
            onStartExam={handleStartExam}
        />
      )}
    </main>
  );
}
