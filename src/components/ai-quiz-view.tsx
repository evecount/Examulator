
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { AIGeneratedQuestion, QuestionWithAnswer } from '@/lib/types';
import { generateQuestion } from '@/ai/flows/generate-question-flow';
import QuestionCard from './ai-question-card';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2, ShieldCheck, Timer } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ChapterSelection from './chapter-selection';

interface AIQuizViewProps {
  partName: string;
  onGoBack: () => void;
  textbookContent: string;
  examId: string;
  allQuestions: QuestionWithAnswer[];
}

const TOTAL_AI_QUESTIONS = 15;

// Helper to get a random item from an array
const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export default function AIQuizView({ partName, onGoBack, textbookContent, examId, allQuestions }: AIQuizViewProps) {
  const { toast } = useToast();
  const [currentQuestion, setCurrentQuestion] = useState<AIGeneratedQuestion | null>(null);
  const [questionCount, setQuestionCount] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [completionTime, setCompletionTime] = useState<number | null>(null);
  
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [quizStarted, setQuizStarted] = useState(false);

  const availableChapters = useMemo(() => {
    const chapters = new Set(allQuestions.map(q => q.chapter).filter(Boolean));
    return Array.from(chapters) as string[];
  }, [allQuestions]);

  const questionsForSelectedChapters = useMemo(() => {
    if (selectedChapters.length === 0) {
      return allQuestions;
    }
    return allQuestions.filter(q => q.chapter && selectedChapters.includes(q.chapter));
  }, [allQuestions, selectedChapters]);


  const fetchQuestion = useCallback(async () => {
    if (questionCount >= TOTAL_AI_QUESTIONS) {
      setIsFinished(true);
      if (startTime) {
        setCompletionTime(Date.now() - startTime);
      }
      return;
    }
    setIsGenerating(true);
    setCurrentQuestion(null);
    try {
      // Pick a random question from the static list to get a topic
      const randomStaticQuestion = getRandomItem(questionsForSelectedChapters);
      const topic = randomStaticQuestion.questionText; // Use question as topic
      
      const chapterContext = selectedChapters.length > 0
        ? `The user is weak in the following chapters: ${selectedChapters.join(', ')}. Please focus the question on these topics.`
        : 'The user has not specified any weak chapters, so you can generate a question from any topic.';


      const question = await generateQuestion({
        topic: `${topic} within the context of ${chapterContext}`,
        textbookContent,
        examId,
      });
      setCurrentQuestion(question);
      setQuestionCount(prev => prev + 1);
    } catch (error) {
      console.error("Failed to generate question:", error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Question',
        description: 'Could not generate a new question. Please try again.',
      });
      // Maybe go back or retry
    } finally {
      setIsGenerating(false);
    }
  }, [questionCount, questionsForSelectedChapters, textbookContent, examId, toast, startTime, selectedChapters]);

  const startQuiz = () => {
    setQuizStarted(true);
    setStartTime(Date.now());
    fetchQuestion();
  };

  useEffect(() => {
    if (quizStarted) {
      fetchQuestion();
    }
  }, [quizStarted]);


  const handleQuestionAnswered = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    // Fetch the next question after a short delay to show the result
    setTimeout(() => {
      fetchQuestion();
    }, 2000); // 2-second delay
  };

  if (!quizStarted) {
    return (
      <ChapterSelection
        availableChapters={availableChapters}
        selectedChapters={selectedChapters}
        onSelectionChange={setSelectedChapters}
        onStartQuiz={startQuiz}
        onGoBack={onGoBack}
      />
    );
  }
  
  if (isFinished) {
    const finalScore = (score / TOTAL_AI_QUESTIONS) * 100;
    const targetScore = 70;
    const completionMinutes = completionTime ? Math.floor(completionTime / 1000 / 60) : 0;
    const completionSeconds = completionTime ? Math.floor(completionTime / 1000) % 60 : 0;

    return (
      <Card className="max-w-2xl mx-auto text-center p-8 shadow-xl border-primary/50">
        <CardHeader>
          <ShieldCheck className={`mx-auto h-16 w-16 ${finalScore >= targetScore ? 'text-green-500' : 'text-destructive'}`} />
          <CardTitle className="font-headline text-3xl mt-4">AI Quiz Finished!</CardTitle>
          <CardTitle className="text-xl mt-2">{partName}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-lg mb-6">You have completed the AI-generated quiz.</p>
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
            <p className="text-muted-foreground mt-1">({score} out of {TOTAL_AI_QUESTIONS} correct)</p>
          </div>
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

  return (
    <div className="space-y-6">
      <Card className="sticky top-4 z-10 shadow-md backdrop-blur-sm bg-card/90">
        <CardHeader>
          <CardTitle className="text-sm font-medium font-headline flex justify-between">
            <span>{partName} - Question {questionCount} of {TOTAL_AI_QUESTIONS}</span>
            <span className="font-bold text-primary">Score: {score}</span>
          </CardTitle>
        </CardHeader>
      </Card>

      {isGenerating && (
        <div className="flex flex-col items-center justify-center text-center p-8 min-h-[300px]">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-lg font-semibold">Generating your next question...</p>
          <p className="text-muted-foreground">This may take a moment.</p>
        </div>
      )}

      {currentQuestion && !isGenerating && (
        <QuestionCard
          key={questionCount} // Use count as key to force re-mount
          question={currentQuestion}
          onAnswered={handleQuestionAnswered}
        />
      )}
      
       <div className="mt-8 flex justify-center">
         <Button onClick={onGoBack} variant="ghost" className="text-muted-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" /> 
            Quit AI Quiz
        </Button>
       </div>
    </div>
  );
}
