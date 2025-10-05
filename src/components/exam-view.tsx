'use client';

import { useState, useEffect } from 'react';
import type { QuestionWithAnswer } from '@/app/page';
import QuestionCard from './question-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Clock, ShieldCheck } from 'lucide-react';

interface ExamViewProps {
  questions: QuestionWithAnswer[];
  textbookContent: string;
  duration: number;
}

export default function ExamView({ questions, textbookContent, duration }: ExamViewProps) {
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0 || isFinished) {
        setIsFinished(true);
        return;
    };
    const timer = setInterval(() => {
      setTimeLeft(prevTime => prevTime > 0 ? prevTime - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isFinished]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const progress = (answeredCount / questions.length) * 100;

  const handleQuestionAnswered = (isCorrect: boolean) => {
    setAnsweredCount(prev => prev + 1);
    if(isCorrect){
        setScore(prev => prev + 1);
    }
  }

  const handleFinishExam = () => {
    setIsFinished(true);
  }

  if (isFinished) {
    const finalScore = (score / questions.length) * 100;
    return (
        <Card className="max-w-2xl mx-auto text-center p-8">
            <CardHeader>
                <ShieldCheck className="mx-auto h-16 w-16 text-primary"/>
                <CardTitle className="font-headline text-3xl mt-4">Exam Finished!</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-lg">You have completed the exam.</p>
                <div className="mt-6">
                    <p className="text-xl">Your Score:</p>
                    <p className="text-5xl font-bold text-primary mt-2">{finalScore.toFixed(0)}%</p>
                    <p className="text-muted-foreground mt-1">({score} out of {questions.length} correct)</p>
                </div>
                <Button onClick={() => window.location.reload()} className="mt-8">
                    Take Another Exam
                </Button>
            </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <Card className="sticky top-4 z-10 shadow-md backdrop-blur-sm bg-card/80">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-headline">Progress</CardTitle>
          <div className="flex items-center gap-2 font-mono text-lg font-bold">
            <Clock className="h-5 w-5" />
            <span>{`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`}</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-xs text-muted-foreground mb-2">{answeredCount} of {questions.length} answered</div>
          <Progress value={progress} />
        </CardContent>
      </Card>

      <div className="space-y-4">
        {questions.map((q, index) => (
          <QuestionCard
            key={index}
            questionNumber={index + 1}
            questionText={q.questionText}
            options={q.options}
            correctAnswer={q.correctAnswer}
            textbookContent={textbookContent}
            onAnswered={handleQuestionAnswered}
          />
        ))}
      </div>
      
      {answeredCount === questions.length && (
         <div className="text-center mt-8">
            <Button onClick={handleFinishExam} size="lg">Finish Exam & See Score</Button>
         </div>
      )}

    </div>
  );
}
