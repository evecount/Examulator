'use client';

import { useState, useEffect } from 'react';
import type { QuestionWithAnswer } from '@/app/page';
import QuestionCard from './question-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Clock, ShieldCheck } from 'lucide-react';

interface ExamViewProps {
  questions: QuestionWithAnswer[];
  duration: number;
}

export default function ExamView({ questions, duration }: ExamViewProps) {
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(Array(questions.length).fill(false));

  useEffect(() => {
    if (isFinished) return;
    if (timeLeft <= 0) {
      setIsFinished(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prevTime => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isFinished]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const progress = (answeredCount / questions.length) * 100;

  const handleQuestionAnswered = (isCorrect: boolean, questionIndex: number) => {
    if (answeredQuestions[questionIndex]) return;

    const newAnsweredQuestions = [...answeredQuestions];
    newAnsweredQuestions[questionIndex] = true;
    setAnsweredQuestions(newAnsweredQuestions);

    setAnsweredCount(prev => prev + 1);
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleFinishExam = () => {
    setIsFinished(true);
  };
  
  const handleRestartExam = () => {
    window.location.reload();
  };


  if (isFinished) {
    const finalScore = (score / questions.length) * 100;
    const targetScore = 75;

    return (
      <Card className="max-w-2xl mx-auto text-center p-8 shadow-xl border-indigo-400">
        <CardHeader>
          <ShieldCheck className="mx-auto h-16 w-16 text-primary" />
          <CardTitle className="font-headline text-3xl mt-4">Exam Finished!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-lg mb-6">You have completed the mock exam.</p>
          <div className="mt-6">
            <p className="text-xl">Your Score:</p>
            <p className="text-5xl font-bold text-primary mt-2">{finalScore.toFixed(0)}%</p>
            <p className="text-muted-foreground mt-1">({score} out of {questions.length} correct)</p>
          </div>
            {finalScore >= targetScore ? (
              <p className="mt-4 text-green-600 font-bold text-lg">
                PASSING GRADE ACHIEVED! (Target: {targetScore}%)
              </p>
            ) : (
              <p className="mt-4 text-red-600 font-bold text-lg">
                More practice needed. (Target: {targetScore}%)
              </p>
            )}
          <Button onClick={handleRestartExam} className="mt-8">
            Take Another Exam
          </Button>
        </CardContent>
      </Card>
    );
  }
  
  const currentQuestion = questions[currentQuestionIndex];
  const isQuestionAnswered = answeredQuestions[currentQuestionIndex];

  return (
    <div className="space-y-8">
      <Card className="sticky top-4 z-10 shadow-md backdrop-blur-sm bg-card/80">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-headline">
             Question {currentQuestionIndex + 1} of {questions.length}
          </CardTitle>
          <div className="flex items-center gap-2 font-mono text-lg font-bold">
            <Clock className="h-5 w-5" />
            <span>{`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`}</span>
          </div>
        </CardHeader>
        <CardContent>
           <div className="text-xs text-muted-foreground mb-2">{score} correct so far</div>
           <Progress value={progress} />
        </CardContent>
      </Card>
      
      <QuestionCard
        key={currentQuestionIndex}
        questionNumber={currentQuestionIndex + 1}
        questionText={currentQuestion.questionText}
        options={currentQuestion.options}
        correctAnswer={currentQuestion.correctAnswer}
        explanation={currentQuestion.explanation}
        onAnswered={(isCorrect) => handleQuestionAnswered(isCorrect, currentQuestionIndex)}
      />

      <div className="flex justify-between items-center mt-8">
        <Button 
          onClick={() => setCurrentQuestionIndex(i => Math.max(0, i-1))}
          disabled={currentQuestionIndex === 0}
          variant="outline"
        >
          Previous
        </Button>
        
        {answeredCount === questions.length && !isFinished && (
            <Button onClick={handleFinishExam} size="lg">Finish & See Score</Button>
        )}

        <Button 
          onClick={() => setCurrentQuestionIndex(i => Math.min(questions.length - 1, i+1))}
          disabled={currentQuestionIndex === questions.length - 1}
          variant="outline"
        >
          Next
        </Button>
      </div>

    </div>
  );
}
