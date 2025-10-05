'use client';

import { useState } from 'react';
import type { GenerateQuestionCardsOutput } from '@/ai/flows/generate-question-cards';
import ExamSetup from '@/components/exam-setup';
import ExamView from '@/components/exam-view';

export type QuestionWithAnswer = GenerateQuestionCardsOutput[0] & {
  correctAnswer: string;
};

export default function Home() {
  const [questions, setQuestions] = useState<QuestionWithAnswer[]>([]);
  const [textbookContent, setTextbookContent] = useState<string>('');
  const [examDuration, setExamDuration] = useState<number>(0);
  const [isExamStarted, setIsExamStarted] = useState<boolean>(false);

  const handleExamStart = (
    generatedQuestions: QuestionWithAnswer[],
    tbContent: string,
    duration: number
  ) => {
    setQuestions(generatedQuestions);
    setTextbookContent(tbContent);
    setExamDuration(duration);
    setIsExamStarted(true);
  };

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Examplify
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Turn your PDF exams into interactive study sessions.
        </p>
      </header>

      {!isExamStarted ? (
        <ExamSetup onExamStart={handleExamStart} />
      ) : (
        <ExamView
          questions={questions}
          textbookContent={textbookContent}
          duration={examDuration}
        />
      )}
    </main>
  );
}
