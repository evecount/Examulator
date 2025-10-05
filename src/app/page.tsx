
'use client';

import { useState } from 'react';
import ExamView from '@/components/exam-view';
import MatchingGame from '@/components/matching-game';
import type { QuestionWithAnswer, MatchingQuestion } from '@/lib/types';
import { BrainCircuit } from 'lucide-react';
import ExamSelection from '@/components/exam-selection';
import { questionSets, matchingQuestionSets, textbookContent } from '@/lib/res5-questions';

type ExamState = {
  questions: QuestionWithAnswer[];
  part: 'Part I' | 'Part II';
  questionSet: string;
  type: 'quiz';
} | {
  questions: MatchingQuestion[];
  part: 'Part II';
  questionSet: string;
  type: 'matching';
};


export default function Home() {
  const [examState, setExamState] = useState<ExamState | null>(null);

  const handleStartExam = (part: 'Part I' | 'Part II', questionSet: string) => {
    if (questionSet === 'Set 3' && part === 'Part II') {
      setExamState({
        questions: matchingQuestionSets[questionSet],
        part: part,
        questionSet: questionSet,
        type: 'matching',
      });
    } else {
      const questionsForPart = questionSets[questionSet].filter(q => q.part === part);
      setExamState({ 
        questions: questionsForPart, 
        part, 
        questionSet,
        type: 'quiz'
      });
    }
  };
  
  const handleGoBack = () => {
    setExamState(null);
  };
  
  const renderContent = () => {
    if (!examState) {
      return <ExamSelection onStartExam={handleStartExam} />;
    }

    if (examState.type === 'matching') {
      return (
        <MatchingGame
          partName={`${examState.questionSet} - ${examState.part}`}
          items={examState.questions}
          onGoBack={handleGoBack}
        />
      );
    }

    return (
      <ExamView
        partName={`${examState.questionSet} - ${examState.part}`}
        questions={examState.questions}
        duration={examState.part === 'Part I' ? 110 : 40}
        onGoBack={handleGoBack}
        textbookContent={textbookContent}
      />
    );
  }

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
      {renderContent()}
    </main>
  );
}
