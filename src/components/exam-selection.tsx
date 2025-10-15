
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { BookOpen, BookMarked, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from './ui/label';
import Link from 'next/link';
import { QuestionWithAnswer, MatchingQuestion } from '@/lib/types';
import { Separator } from './ui/separator';

interface ExamSelectionProps {
  onStartExam: (part: 'Part I' | 'Part II' | 'M9A Exam Mastery', questionSet: string) => void;
  examId: string;
  questionSets: { [key: string]: QuestionWithAnswer[] };
  matchingQuestionSets: { [key: string]: MatchingQuestion[] } | null;
  onStartAiQuiz: () => void;
  hasAiQuiz: boolean;
}

export default function ExamSelection({ onStartExam, examId, questionSets, matchingQuestionSets, onStartAiQuiz, hasAiQuiz }: ExamSelectionProps) {
  const questionSetNames = Object.keys(questionSets);
  const [selectedSet, setSelectedSet] = useState<string>(questionSetNames[0] || '');
  
  const getQuestionCount = (part: 'Part I' | 'Part II') => {
      if (selectedSet && questionSets[selectedSet]) {
          return questionSets[selectedSet].filter(q => q.part === part).length;
      }
      return 0;
  }
  
  const hasPartTwoMatching = selectedSet && matchingQuestionSets && matchingQuestionSets[selectedSet];
  const hasRatioReference = examId === 'res5';
  const isM9A = examId === 'm9a';

  if (isM9A) {
    return (
      <div className="flex flex-col items-center space-y-8">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <BookOpen className="mx-auto h-12 w-12 text-primary"/>
          <CardTitle className="font-headline text-2xl">Choose Your Exam</CardTitle>
          <CardDescription>Select a mock exam.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={() => onStartExam('M9A Exam Mastery', 'M9A Exam Mastery')}
            className="w-full"
            size="lg"
          >
            Start M9A Exam Mastery (100 Questions)
          </Button>
        </CardContent>
      </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center space-y-8">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <BookOpen className="mx-auto h-12 w-12 text-primary"/>
          <CardTitle className="font-headline text-2xl">Choose Your Exam</CardTitle>
          <CardDescription>Select a mock exam or try an AI-generated quiz.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {questionSetNames.length > 0 ? (
            <>
              <div className="space-y-2 text-left">
                <Label htmlFor="question-set-select">Mock Exam Set</Label>
                <Select onValueChange={setSelectedSet} value={selectedSet}>
                  <SelectTrigger id="question-set-select">
                    <SelectValue placeholder="Select a question set" />
                  </SelectTrigger>
                  <SelectContent>
                    {questionSetNames.map(setName => (
                        <SelectItem key={setName} value={setName}>{setName}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <Button
                onClick={() => onStartExam('Part I', selectedSet)}
                className="w-full"
                size="lg"
                disabled={!selectedSet || getQuestionCount('Part I') === 0}
              >
                Start Part I ({getQuestionCount('Part I')} questions)
              </Button>

              {hasPartTwoMatching ? (
                <Button
                    onClick={() => onStartExam('Part II', selectedSet)}
                    className="w-full"
                    size="lg"
                    variant="secondary"
                    disabled={!selectedSet}
                >
                    Start Part II (Matching Game)
                </Button>
              ) : (
                <Button
                    onClick={() => onStartExam('Part II', selectedSet)}
                    className="w-full"
                    size="lg"
                    variant="secondary"
                    disabled={!selectedSet || getQuestionCount('Part II') === 0}
                >
                    Start Part II ({getQuestionCount('Part II')} questions)
                </Button>
              )}

              <Separator />

              {hasAiQuiz && (
                <Button onClick={onStartAiQuiz} className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Start AI Speed Quiz (15 Qs)
                </Button>
              )}

              {hasRatioReference && (
                <Link href={`/exam/${examId}/ratios`} passHref className='w-full'>
                  <Button variant="outline" className="w-full">
                    <BookMarked className="mr-2 h-4 w-4" />
                    View Ratio Reference
                  </Button>
                </Link>
              )}
            </>
          ) : (
             <p className="text-muted-foreground">No question sets available for this exam yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
