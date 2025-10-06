
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { BookOpen, BookMarked } from 'lucide-react';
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

interface ExamSelectionProps {
  onStartExam: (part: 'Part I' | 'Part II', questionSet: string) => void;
  examId: string;
  questionSets: { [key: string]: QuestionWithAnswer[] };
  matchingQuestionSets: { [key: string]: MatchingQuestion[] } | null;
}

export default function ExamSelection({ onStartExam, examId, questionSets, matchingQuestionSets }: ExamSelectionProps) {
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

  return (
    <div className="flex flex-col items-center space-y-8">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <BookOpen className="mx-auto h-12 w-12 text-primary"/>
          <CardTitle className="font-headline text-2xl">Choose Your Exam</CardTitle>
          <CardDescription>Select which mock exam set and part you would like to take.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {questionSetNames.length > 0 ? (
            <>
              <div className="space-y-2 text-left">
                <Label htmlFor="question-set-select">Exam Set</Label>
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
