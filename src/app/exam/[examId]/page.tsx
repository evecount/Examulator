
'use client';

import { useState } from 'react';
import ExamView from '@/components/exam-view';
import MatchingGame from '@/components/matching-game';
import type { QuestionWithAnswer, MatchingQuestion } from '@/lib/types';
import { BrainCircuit, Loader2, Home, Calculator } from 'lucide-react';
import ExamSelection from '@/components/exam-selection';
import { getExamData } from '@/lib/exams';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type ExamState = {
  questions: QuestionWithAnswer[];
  part: 'Part I' | 'Part II' | 'Speed Quiz';
  questionSet: string;
  type: 'quiz';
} | {
  questions: MatchingQuestion[];
  part: 'Part II';
  questionSet: string;
  type: 'matching';
};

// Helper function to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
}

const m9Reminders = [
    { goal: 'Net Units Purchased', steps: '1. Calculate Allocated Premium (if RP). 2. Calculate Units Purchased (AP/OP). 3. Calculate Bid Price (OP×(1−BOS)). 4. Calculate Units Cancelled (Charges/BP). 5. Net Units = Step 2 - Step 4.' },
    { goal: 'DB4 Payout', steps: '1. Calculate Bid Price (BP). 2. Calculate Unit Value (Units×BP). 3. Calculate DB4 = Max(Unit Value, Sum Assured).' },
    { goal: 'Mortality Charge', steps: '1. Calculate NAR. (If DB3: NAR=Sum Assured. If DB4: NAR=Sum Assured−Unit Value). 2. Apply the rate: (q/1,000) × NAR.' },
]


export default function ExamPage() {
  const [examState, setExamState] = useState<ExamState | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const params = useParams();
  const examId = params.examId as string;

  const { questionSets, matchingQuestionSets, textbookContent, examName } = getExamData(examId);

  const handleStartExam = (part: 'Part I' | 'Part II', questionSet: string) => {
    if (matchingQuestionSets && matchingQuestionSets[questionSet] && part === 'Part II') {
      setExamState({
        questions: matchingQuestionSets[questionSet],
        part: part,
        questionSet: questionSet,
        type: 'matching',
      });
    } else {
      const questionsForPart = questionSets[questionSet]?.filter(q => q.part === part) || [];
      setExamState({
        questions: questionsForPart,
        part,
        questionSet,
        type: 'quiz'
      });
    }
  };
  
  const handleStartSpeedQuiz = () => {
    // Consolidate all available questions from all sets into a single array
    const allQuestions = Object.values(questionSets).flat();
    
    // Shuffle the array and take the first 15 questions
    const randomQuestions = shuffleArray(allQuestions).slice(0, 15);

    setExamState({
      questions: randomQuestions,
      part: 'Speed Quiz',
      questionSet: 'Randomized',
      type: 'quiz'
    });
  };

  const handleGoBack = () => {
    setExamState(null);
  };

  const renderContent = () => {
    if (isGenerating) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-8">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Generating your quiz...</p>
                <p className="text-muted-foreground">This may take a moment.</p>
            </div>
        )
    }

    if (!examState) {
      return (
        <div className="flex flex-col gap-8 items-center">
            {examId === 'm9' && (
                <Card className="w-full max-w-4xl">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center">
                            <Calculator className="mr-3 h-7 w-7 text-primary"/>
                            Coherence Reminders: M9 Calculations
                        </CardTitle>
                        <CardDescription>Key calculation sequences for ILP questions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[30%]">Goal</TableHead>
                                    <TableHead>Sequence of Steps</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {m9Reminders.map(reminder => (
                                    <TableRow key={reminder.goal}>
                                        <TableCell className="font-bold">{reminder.goal}</TableCell>
                                        <TableCell className="font-mono text-xs">{reminder.steps}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}
            <ExamSelection 
              onStartExam={handleStartExam} 
              examId={examId}
              questionSets={questionSets}
              matchingQuestionSets={matchingQuestionSets}
              onStartAiQuiz={handleStartSpeedQuiz}
              hasAiQuiz={examId === 'res5'}
            />
        </div>
      );
    }

    if (examState.type === 'matching') {
      return (
        <MatchingGame
          partName={`${examState.questionSet} - ${examState.part}`}
          items={examState.questions}
          onGoBack={handleGoBack}
        />
      );
    }

    return (
      <ExamView
        partName={`${examState.questionSet} - ${examState.part}`}
        questions={examState.questions}
        duration={examState.part === 'Part I' ? 110 : (examState.part === 'Speed Quiz' ? 20 : 40)}
        onGoBack={handleGoBack}
        textbookContent={textbookContent}
      />
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12 relative">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          {examName} Mock Exam
        </h1>
        <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
          <BrainCircuit className="w-5 h-5 mr-2" />
          A digital version of your mock exam.
        </p>
        <Link href="/" passHref className="absolute top-0 left-0">
          <Button variant="outline">
            <Home className="mr-2 h-4 w-4" />
            Hub
          </Button>
        </Link>
      </header>
      {renderContent()}
    </main>
  );
}
