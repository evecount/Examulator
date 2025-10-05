'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { allQuestions } from '@/lib/res5-questions';

interface ExamSelectionProps {
  onStartExam: (part: 'Part I' | 'Part II') => void;
}

export default function ExamSelection({ onStartExam }: ExamSelectionProps) {
  const part1QuestionsCount = allQuestions.filter(q => q.part === 'Part I').length;
  const part2QuestionsCount = allQuestions.filter(q => q.part === 'Part II').length;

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
            onClick={() => onStartExam('Part I')}
            className="w-full"
            size="lg"
          >
            Start Part I ({part1QuestionsCount} questions)
          </Button>
          <Button
            onClick={() => onStartExam('Part II')}
            className="w-full"
            size="lg"
            variant="secondary"
          >
            Start Part II ({part2QuestionsCount} questions)
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
