'use client';

import { useState, useEffect } from 'react';
import type { QuestionWithAnswer } from '@/lib/types';
import QuestionCard from './question-card';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Clock, ShieldCheck, ArrowLeft, ChevronsRight, ChevronsLeft, Timer } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { useUser, useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface ExamViewProps {
  partName: string;
  questions: QuestionWithAnswer[];
  duration: number;
  onGoBack: () => void;
  textbookContent: string;
  examId: string;
}

export default function ExamView({ partName, questions, duration, onGoBack, textbookContent, examId }: ExamViewProps) {
  const totalQuestions = questions.length;
  
  const { user } = useUser();
  const firestore = useFirestore();

  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [completionTime, setCompletionTime] = useState<number | null>(null);

  // Store user answers: { [questionId]: { selected: string, isCorrect: boolean } }
  const [userAnswers, setUserAnswers] = useState<{[key: number]: { selected: string, isCorrect: boolean }}>({});

  const answeredCount = Object.keys(userAnswers).length;

  useEffect(() => {
    if (isFinished) return;
    if (timeLeft <= 0) {
      handleFinishExam();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prevTime => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isFinished]);
  
  useEffect(() => {
      setTimeLeft(duration * 60);
      setUserAnswers({});
      setCurrentQuestionIndex(0);
      setIsFinished(false);
      setScore(0);
      setCompletionTime(null);
  }, [partName, questions, duration]);


  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  const handleQuestionAnswered = (questionId: number, selectedAnswer: string, isCorrect: boolean) => {
    if (userAnswers[questionId]) return; // Already answered

    setUserAnswers(prev => ({...prev, [questionId]: { selected: selectedAnswer, isCorrect }}));
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleFinishExam = async () => {
    const timeTaken = (duration * 60) - timeLeft;
    setCompletionTime(timeTaken);
    setIsFinished(true);

    if (user && firestore) {
      try {
        const resultsCollection = collection(firestore, `users/${user.uid}/examResults`);
        await addDoc(resultsCollection, {
            userId: user.uid,
            examId: examId,
            score: totalQuestions > 0 ? (score / totalQuestions) * 100 : 0,
            totalQuestions: totalQuestions,
            correctAnswers: score,
            partName: partName,
            completedAt: serverTimestamp()
        });
      } catch (error) {
        console.error("Error saving exam result: ", error);
        // Optionally, show a toast to the user
      }
    }
  };
  
  if (isFinished) {
    const finalScore = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
    const targetScore = partName.includes('Part I') ? 75 : 80;

    const completionMinutes = completionTime ? Math.floor(completionTime / 60) : 0;
    const completionSeconds = completionTime ? completionTime % 60 : 0;


    return (
      <Card className="max-w-2xl mx-auto text-center p-8 shadow-xl border-primary/50">
        <CardHeader>
          <ShieldCheck className={`mx-auto h-16 w-16 ${finalScore >= targetScore ? 'text-green-500' : 'text-destructive'}`} />
          <CardTitle className="font-headline text-3xl mt-4">Exam Finished!</CardTitle>
          <CardTitle className="text-xl mt-2">{partName}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-lg mb-6">You have completed this part of the mock exam.</p>

          {completionTime !== null && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground mb-6">
              <Timer className="h-5 w-5" />
              <span className="text-lg">
                Completion Time: {String(completionMinutes).padStart(2, '0')}:{String(completionSeconds).padStart(2, '0')}
              </span>
            </div>
          )}

          <div className="mt-6">
            <p className="text-xl">Your Score:</p>
            <p className={`text-5xl font-bold mt-2 ${finalScore >= targetScore ? 'text-green-500' : 'text-destructive'}`}>{finalScore.toFixed(0)}%</p>
            <p className="text-muted-foreground mt-1">({score} out of {totalQuestions} correct)</p>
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
        </CardContent>
         <CardFooter className="flex flex-col gap-4">
            <Button onClick={onGoBack} className="w-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Exam Selection
            </Button>
         </CardFooter>
      </Card>
    );
  }
  
  if (totalQuestions === 0) {
    return (
        <div className="text-center">
            <p className="text-lg text-destructive">No questions available for this part.</p>
            <Button onClick={onGoBack} className="mt-8">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
            </Button>
        </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="space-y-6">
      <Card className="sticky top-4 z-10 shadow-md backdrop-blur-sm bg-card/90">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-headline">
             {partName} - Question {currentQuestionIndex + 1} of {totalQuestions}
          </CardTitle>
          <div className="flex items-center gap-2 font-mono text-lg font-bold">
            <Clock className="h-5 w-5" />
            <span>{`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`}</span>
          </div>
        </CardHeader>
        <CardContent>
           <div className="text-xs text-muted-foreground mb-2">{answeredCount} of {totalQuestions} answered</div>
           <Progress value={progress} />
        </CardContent>
      </Card>
      
      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        onAnswered={(selected, isCorrect) => handleQuestionAnswered(currentQuestion.id, selected, isCorrect)}
        textbookContent={textbookContent}
        userAnswer={userAnswers[currentQuestion.id]?.selected}
      />

      <div className="flex justify-between items-center mt-6">
        <Button 
          onClick={() => setCurrentQuestionIndex(i => Math.max(0, i-1))}
          disabled={currentQuestionIndex === 0}
          variant="outline"
        >
          <ChevronsLeft />
          Previous
        </Button>
        
        <div className="text-sm text-muted-foreground">
            Question {currentQuestionIndex + 1} of {totalQuestions}
        </div>

        <Button 
          onClick={() => setCurrentQuestionIndex(i => Math.min(totalQuestions - 1, i+1))}
          disabled={currentQuestionIndex === totalQuestions - 1}
          variant="outline"
        >
          Next
          <ChevronsRight />
        </Button>
      </div>

       <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" className="text-muted-foreground"><ArrowLeft className="mr-2 h-4 w-4"/> Back to Selection</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure you want to go back?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Your progress for this exam part will be lost.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={onGoBack}>Yes, Go Back</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            {answeredCount === totalQuestions && !isFinished ? (
              <Button onClick={handleFinishExam} size="lg" className="bg-green-600 hover:bg-green-700">Finish & See Score</Button>
             ) : (
              <Button onClick={handleFinishExam} size="lg" variant="destructive" disabled={isFinished}>Finish Exam</Button>
            )}
       </div>

    </div>
  );
}
