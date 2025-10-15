'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
  const [selectedSet, setSelectedSet] = useState<string>(Object.keys(questionSets)[0] || '');

  const setKeys = Object.keys(questionSets);
  const partIQuestionsCount = selectedSet ? questionSets[selectedSet]?.filter(q => q.part === 'Part I').length : 0;
  const partIIQuestionsCount = selectedSet ? questionSets[selectedSet]?.filter(q => q.part === 'Part II').length : 0;
  const m9aQuestionsCount = selectedSet ? questionSets[selectedSet]?.filter(q => q.part === 'M9A Exam Mastery').length : 0;
  
  const partIIMatchingCount = matchingQuestionSets && selectedSet ? matchingQuestionSets[selectedSet]?.length : 0;


  const handleStart = (part: 'Part I' | 'Part II' | 'M9A Exam Mastery') => {
    onStartExam(part, selectedSet);
  };
  
  const showPartI = partIQuestionsCount > 0;
  const showPartII = partIIQuestionsCount > 0 || partIIMatchingCount > 0;
  const showM9A = m9aQuestionsCount > 0;

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-xl border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Select Your Exam Mode</CardTitle>
        <CardDescription>Choose a question set and a part to begin your practice.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {setKeys.length > 1 && (
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <label htmlFor="question-set" className="text-lg font-semibold whitespace-nowrap">Question Set:</label>
            <Select value={selectedSet} onValueChange={setSelectedSet}>
              <SelectTrigger id="question-set" className="w-full sm:w-auto">
                <SelectValue placeholder="Select a set" />
              </SelectTrigger>
              <SelectContent>
                {setKeys.map(key => (
                  <SelectItem key={key} value={key}>{key}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {showPartI && (
            <Button onClick={() => handleStart('Part I')} size="lg" variant="outline" className="h-auto py-4 text-left justify-start">
              <CheckSquare className="mr-4 h-8 w-8 text-primary" />
              <div>
                <p className="font-bold text-lg">Part I</p>
                <p className="text-sm text-muted-foreground">{partIQuestionsCount} Questions</p>
              </div>
            </Button>
          )}

          {showPartII && (
            <Button onClick={() => handleStart('Part II')} size="lg" variant="outline" className="h-auto py-4 text-left justify-start">
              <Gamepad2 className="mr-4 h-8 w-8 text-accent" />
               <div>
                <p className="font-bold text-lg">Part II</p>
                 <p className="text-sm text-muted-foreground">
                    {partIIQuestionsCount > 0 && `${partIIQuestionsCount} Questions`}
                    {partIIQuestionsCount > 0 && partIIMatchingCount > 0 && ' & '}
                    {partIIMatchingCount > 0 && `${partIIMatchingCount}-item Matching`}
                </p>
              </div>
            </Button>
          )}
          
          {showM9A && (
            <Button onClick={() => handleStart('M9A Exam Mastery')} size="lg" variant="outline" className="h-auto py-4 text-left justify-start md:col-span-2">
              <CheckSquare className="mr-4 h-8 w-8 text-primary" />
              <div>
                <p className="font-bold text-lg">M9A Exam Mastery</p>
                <p className="text-sm text-muted-foreground">{m9aQuestionsCount} Questions</p>
              </div>
            </Button>
          )}
          
          {hasAiQuiz && (
            <Button onClick={onStartAiQuiz} size="lg" className="h-auto py-4 text-left justify-start md:col-span-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
              <Brain className="mr-4 h-8 w-8" />
              <div>
                <p className="font-bold text-lg">AI Speed Quiz</p>
                <p className="text-sm text-purple-200">15 random questions from all sets to test your speed.</p>
              </div>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
