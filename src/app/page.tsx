'use client';

import { useState } from 'react';
import ExamView from '@/components/exam-view';
import ExamSetup from '@/components/exam-setup';
import type { QuestionWithAnswer } from '@/lib/types';
import { Zap, BrainCircuit } from 'lucide-react';
import ExamSelection from '@/components/exam-selection';

export default function Home() {
  const [examState, setExamState] = useState<{
    questions: QuestionWithAnswer[];
    textbookContent: string;
  } | null>(null);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<QuestionWithAnswer[] | null>(null);

  const handleExamGenerated = (
    questions: QuestionWithAnswer[],
    textbookContent: string,
  ) => {
    setGeneratedQuestions(questions);
    setExamState({ questions, textbookContent });
    setIsGenerating(false);
  };
  
  const handleGoBack = () => {
    setExamState(null);
    setGeneratedQuestions(null);
  };
  
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          AI-Powered RES5 Mock Exam
        </h1>
        <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
          <BrainCircuit className="w-5 h-5 mr-2" />
          Generate an interactive exam from your own materials.
        </p>
      </header>

      {generatedQuestions ? (
        <ExamSelection 
          allQuestions={generatedQuestions}
          textbookContent={examState!.textbookContent}
          onGoBack={handleGoBack}
        />
      ) : (
         <ExamSetup 
            onExamGenerated={handleExamGenerated}
            onGenerating={setIsGenerating}
        />
      )}

      {isGenerating && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <Zap className="w-12 h-12 mx-auto text-primary animate-pulse" />
              <h2 className="text-xl font-bold mt-4">Generating Your Exam...</h2>
              <p className="text-muted-foreground mt-2">The AI is parsing your documents and building the questions.</p>
              <p className="text-sm text-muted-foreground mt-4">(This may take a minute)</p>
            </div>
         </div>
      )}
    </main>
  );
}
