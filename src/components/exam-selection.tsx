
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookCopy, Brain, CheckSquare, Gamepad2, ArrowRight } from 'lucide-react';
import type { QuestionWithAnswer, MatchingQuestion } from '@/lib/types';
import Link from 'next/link';

interface ExamSelectionProps {
  onStartExam: (part: 'Part I' | 'Part II' | 'M9A Exam Mastery', questionSet: string) => void;
  onStartAiQuiz: () => void;
  examId: string;
  questionSets: { [key: string]: QuestionWithAnswer[] };
  matchingQuestionSets: { [key: string]: MatchingQuestion[] } | null;
  hasAiQuiz: boolean;
}

export default function ExamSelection({ onStartExam, examId, questionSets, matchingQuestionSets, onStartAiQuiz, hasAiQuiz }: ExamSelectionProps) {
  // Since we've consolidated, there's only one "set" or pool of questions.
  const questionPoolKey = Object.keys(questionSets)[0] || 'default';

  const partIQuestionsCount = questionSets[questionPoolKey]?.filter(q => q.part === 'Part I').length || 0;
  const partIIQuestionsCount = questionSets[questionPoolKey]?.filter(q => q.part === 'Part II').length || 0;
  const m9aQuestionsCount = questionSets[questionPoolKey]?.filter(q => q.part === 'M9A Exam Mastery').length || 0;
  
  const partIIMatchingCount = matchingQuestionSets && matchingQuestionSets[questionPoolKey]?.length || 0;

  const handleStart = (part: 'Part I' | 'Part II' | 'M9A Exam Mastery') => {
    // We always use the single, consolidated question pool.
    onStartExam(part, questionPoolKey);
  };
  
  const isRes5 = examId === 'res5';
  const isSinglePartExam = !isRes5 && (partIQuestionsCount > 0 || m9aQuestionsCount > 0);

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-xl border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Select Your Exam Mode</CardTitle>
        <CardDescription>Choose between a full mock exam or a dynamic AI quiz.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isRes5 && (
                <>
                    <Button onClick={() => handleStart('Part I')} size="lg" variant="outline" className="h-auto py-4 text-left justify-start">
                        <CheckSquare className="mr-4 h-8 w-8 text-primary" />
                        <div>
                            <p className="font-bold text-lg">Full Mock Exam - Part I</p>
                            <p className="text-sm text-muted-foreground">{partIQuestionsCount} Questions</p>
                        </div>
                    </Button>
                    <Button onClick={() => handleStart('Part II')} size="lg" variant="outline" className="h-auto py-4 text-left justify-start">
                         <Gamepad2 className="mr-4 h-8 w-8 text-accent" />
                        <div>
                            <p className="font-bold text-lg">Full Mock Exam - Part II</p>
                            <p className="text-sm text-muted-foreground">
                                {partIIQuestionsCount > 0 && `${partIIQuestionsCount} Questions`}
                                {partIIQuestionsCount > 0 && partIIMatchingCount > 0 && ' & '}
                                {partIIMatchingCount > 0 && `${partIIMatchingCount}-item Matching`}
                            </p>
                        </div>
                    </Button>
                </>
            )}

            {isSinglePartExam && (
                 <Button onClick={() => handleStart(examId === 'm9a' ? 'M9A Exam Mastery' : 'Part I')} size="lg" variant="outline" className="h-auto py-4 text-left justify-start md:col-span-2">
                    <CheckSquare className="mr-4 h-8 w-8 text-primary" />
                    <div>
                        <p className="font-bold text-lg">Full Mock Exam</p>
                        <p className="text-sm text-muted-foreground">{partIQuestionsCount || m9aQuestionsCount} Questions</p>
                    </div>
                </Button>
            )}
          
          {hasAiQuiz && (
            <Button onClick={onStartAiQuiz} size="lg" className="h-auto py-4 text-left justify-start md:col-span-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
              <Brain className="mr-4 h-8 w-8" />
              <div>
                <p className="font-bold text-lg">AI Speed Quiz</p>
                <p className="text-sm text-purple-200">Generates questions on-the-fly to test your mastery.</p>
              </div>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
