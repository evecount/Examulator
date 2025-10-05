'use client';

import { useState } from 'react';
import ExamView from '@/components/exam-view';
import ExamSelection from '@/components/exam-selection';
import { PART_ONE_QUESTIONS, PART_TWO_QUESTIONS } from '@/lib/res5-mock-questions';
import { Zap } from 'lucide-react';

export type QuestionWithAnswer = (typeof PART_ONE_QUESTIONS)[0];

export default function Home() {
  const [selectedPart, setSelectedPart] = useState<'part1' | 'part2' | null>(null);

  const handleSelectPart = (part: 'part1' | 'part2') => {
    setSelectedPart(part);
  };
  
  const handleGoBack = () => {
    setSelectedPart(null);
  };
  
  const getExamProps = () => {
    if (selectedPart === 'part1') {
      return {
        partName: "Part 1",
        questions: PART_ONE_QUESTIONS,
        duration: 90, // Approx 1.5 mins per question
      };
    }
    if (selectedPart === 'part2') {
      return {
        partName: "Part 2",
        questions: PART_TWO_QUESTIONS,
        duration: 30, // Approx 1.5 mins per question
      };
    }
    return null;
  };

  const examProps = getExamProps();

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          RES5 Mock Exam
        </h1>
        <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
          <Zap className="w-5 h-5 mr-2" />
          Corpus Size: {PART_ONE_QUESTIONS.length + PART_TWO_QUESTIONS.length} Questions
        </p>
      </header>

      {examProps ? (
        <ExamView 
          key={selectedPart}
          partName={examProps.partName}
          questions={examProps.questions}
          duration={examProps.duration} 
          onGoBack={handleGoBack}
        />
      ) : (
         <ExamSelection 
            onSelectPart={handleSelectPart}
            partOneCount={PART_ONE_QUESTIONS.length}
            partTwoCount={PART_TWO_QUESTIONS.length}
        />
      )}
    </main>
  );
}
