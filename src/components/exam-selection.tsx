'use client';

import { useState } from 'react';
import type { QuestionWithAnswer } from '@/lib/types';
import ExamView from './exam-view';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface ExamSelectionProps {
  allQuestions: QuestionWithAnswer[];
  textbookContent: string;
  onGoBack: () => void;
}

export default function ExamSelection({ allQuestions, textbookContent, onGoBack }: ExamSelectionProps) {
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  
  const part1Questions = allQuestions.filter(q => q.part === 'Part I');
  const part2Questions = allQuestions.filter(q => q.part === 'Part II');

  const handleStartPart = (part: string) => {
    setSelectedPart(part);
  };
  
  const handleBackToSelection = () => {
      setSelectedPart(null);
  }

  if (selectedPart) {
    const questions = selectedPart === 'Part I' ? part1Questions : part2Questions;
    const duration = selectedPart === 'Part I' ? 90 : 30; // Example durations
    return (
      <ExamView
        partName={selectedPart}
        questions={questions}
        duration={duration}
        onGoBack={handleBackToSelection}
        textbookContent={textbookContent}
      />
    );
  }

  return (
    <div className="flex flex-col items-center space-y-8">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <BookOpen className="mx-auto h-12 w-12 text-primary"/>
          <CardTitle className="font-headline text-2xl">Choose Your Exam Part</CardTitle>
          <CardDescription>Select which part of the RES5 mock exam you would like to take.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={() => handleStartPart('Part I')}
            className="w-full"
            size="lg"
            disabled={part1Questions.length === 0}
          >
            Start Part I ({part1Questions.length} questions)
          </Button>
          <Button
            onClick={() => handleStartPart('Part II')}
            className="w-full"
            size="lg"
            variant="secondary"
            disabled={part2Questions.length === 0}
          >
            Start Part II ({part2Questions.length} questions)
          </Button>
        </CardContent>
      </Card>
      <Button variant="ghost" onClick={onGoBack}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Generate a New Exam
      </Button>
    </div>
  );
}
