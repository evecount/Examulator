'use client';

import { useState } from 'react';
import type { GenerateQuestionCardsOutput } from '@/ai/flows/generate-question-cards';
import ExamSetup from '@/components/exam-setup';
import ExamView from '@/components/exam-view';
import { Loader2 } from 'lucide-react';

export type QuestionWithAnswer = GenerateQuestionCardsOutput[0] & {
  correctAnswer: string;
};

export default function Home() {
  const [questions, setQuestions] = useState<QuestionWithAnswer[]>([]);
  const [textbookContent, setTextbookContent] = useState<string>('');
  const [examDuration, setExamDuration] = useState<number>(0);
  const [isExamStarted, setIsExamStarted] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const handleExamStart = (
    generatedQuestions: QuestionWithAnswer[],
    tbContent: string,
    duration: number
  ) => {
    setQuestions(generatedQuestions);
    setTextbookContent(tbContent);
    setExamDuration(duration);
    setIsExamStarted(true);
    setIsGenerating(false);
  };

  const handleGenerating = (generating: boolean) => {
    setIsGenerating(generating);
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

      {isGenerating ? (
        <div className="flex flex-col items-center justify-center gap-4 p-8">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-muted-foreground">Generating your exam, please wait...</p>
        </div>
      ) : !isExamStarted ? (
        <ExamSetup onExamStart={handleExamStart} onGenerating={handleGenerating} />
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
