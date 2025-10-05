'use client';

import { useState, useEffect } from 'react';
import type { QuestionWithAnswer } from '@/app/page';
import QuestionCard from './question-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Clock, ShieldCheck } from 'lucide-react';
import ExamSetup from './exam-setup';

interface ExamViewProps {
  partOneQuestions: QuestionWithAnswer[];
  partTwoQuestions: QuestionWithAnswer[];
  duration: number;
}

export default function ExamView({ partOneQuestions: initialP1, partTwoQuestions: initialP2, duration: initialDuration }: ExamViewProps) {
  const [partOneQuestions, setPartOneQuestions] = useState(initialP1);
  const [partTwoQuestions, setPartTwoQuestions] = useState(initialP2);
  const [textbookContent, setTextbookContent] = useState('');
  const [duration, setDuration] = useState(initialDuration);
  const [examStarted, setExamStarted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const questions = [...partOneQuestions, ...partTwoQuestions];
  const totalQuestions = questions.length;
  
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(Array(totalQuestions).fill(false));

  useEffect(() => {
    if (!examStarted || isFinished) return;
    if (timeLeft <= 0) {
      handleFinishExam();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prevTime => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isFinished, examStarted]);
  
  useEffect(() => {
      setTimeLeft(duration * 60);
      setAnsweredQuestions(Array(totalQuestions).fill(false));
  }, [duration, totalQuestions]);


  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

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
  
  const getPartInfo = () => {
    if (currentQuestionIndex < partOneQuestions.length) {
      return {
        part: 1,
        questionNumber: currentQuestionIndex + 1,
        totalInPart: partOneQuestions.length,
      };
    } else {
      return {
        part: 2,
        questionNumber: currentQuestionIndex - partOneQuestions.length + 1,
        totalInPart: partTwoQuestions.length,
      };
    }
  };

  const handleExamStart = (questions: QuestionWithAnswer[], textbookContent: string, duration: number) => {
    const p1 = questions.slice(0, 40);
    const p2 = questions.slice(40);
    setPartOneQuestions(p1);
    setPartTwoQuestions(p2);
    setTextbookContent(textbookContent);
    setDuration(duration);
    setExamStarted(true);
    setIsGenerating(false);
  };

  if (!examStarted) {
    if (isGenerating) {
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-24 w-24 mb-4 mx-auto animate-spin border-t-primary"></div>
              <h2 className="text-2xl font-semibold text-gray-700">Generating Your Exam...</h2>
              <p className="w-1/2 mx-auto mt-2 text-gray-500">
                The AI is processing your PDFs and crafting the questions. This might take a minute.
              </p>
            </div>
          </div>
        )
    }
    return <ExamSetup onExamStart={handleExamStart} onGenerating={setIsGenerating}/>;
  }


  if (isFinished) {
    const finalScore = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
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
          <Button onClick={handleRestartExam} className="mt-8">
            Take Another Exam
          </Button>
        </CardContent>
      </Card>
    );
  }
  
  if (totalQuestions === 0) {
    return (
        <div className="text-center">
            No questions available. Please set up a new exam.
            <Button onClick={handleRestartExam} className="mt-8">
                Go to Setup
            </Button>
        </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex];
  const partInfo = getPartInfo();

  return (
    <div className="space-y-8">
      <Card className="sticky top-4 z-10 shadow-md backdrop-blur-sm bg-card/80">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium font-headline">
             Part {partInfo.part} - Question {partInfo.questionNumber} of {partInfo.totalInPart}
          </CardTitle>
          <div className="flex items-center gap-2 font-mono text-lg font-bold">
            <Clock className="h-5 w-5" />
            <span>{`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`}</span>
          </div>
        </CardHeader>
        <CardContent>
           <div className="text-xs text-muted-foreground mb-2">{score} correct so far (Total Exam)</div>
           <Progress value={progress} />
        </CardContent>
      </Card>
      
      <QuestionCard
        key={currentQuestionIndex}
        questionNumber={partInfo.questionNumber}
        questionText={currentQuestion.questionText}
        options={currentQuestion.options}
        correctAnswer={currentQuestion.correctAnswer}
        explanation={currentQuestion.explanation}
        onAnswered={(isCorrect) => handleQuestionAnswered(isCorrect, currentQuestionIndex)}
        textbookContent={textbookContent}
      />

      <div className="flex justify-between items-center mt-8">
        <Button 
          onClick={() => setCurrentQuestionIndex(i => Math.max(0, i-1))}
          disabled={currentQuestionIndex === 0}
          variant="outline"
        >
          Previous
        </Button>
        
        {answeredCount === totalQuestions && !isFinished && (
            <Button onClick={handleFinishExam} size="lg">Finish & See Score</Button>
        )}

        <Button 
          onClick={() => setCurrentQuestionIndex(i => Math.min(totalQuestions - 1, i+1))}
          disabled={currentQuestionIndex === totalQuestions - 1}
          variant="outline"
        >
          Next
        </Button>
      </div>

    </div>
  );
}

    