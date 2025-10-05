'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2, XCircle, Loader2, Lightbulb } from 'lucide-react';
import { provideImmediateFeedback } from '@/ai/flows/provide-immediate-feedback';

interface QuestionCardProps {
  questionNumber: number;
  questionText: string;
  options: string[];
  correctAnswer: string;
  textbookContent: string;
  onAnswered: (isCorrect: boolean) => void;
}

type FeedbackState = {
  type: 'correct' | 'incorrect';
  message: string;
} | null;

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export default function QuestionCard({
  questionNumber,
  questionText,
  options,
  correctAnswer,
  textbookContent,
  onAnswered,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [isLoadingFeedback, setIsLoadingFeedback] = useState(false);

  const shuffledOptions = useMemo(() => shuffleArray(options), [options]);

  const handleValueChange = async (value: string) => {
    if (isAnswered) return;

    setSelectedAnswer(value);
    setIsAnswered(true);
    const isCorrect = value === correctAnswer;
    onAnswered(isCorrect);

    if (isCorrect) {
      setFeedback({ type: 'correct', message: 'Great job! That is the correct answer.' });
    } else {
      setIsLoadingFeedback(true);
      try {
        const feedbackResponse = await provideImmediateFeedback({
          question: questionText,
          selectedAnswer: value,
          correctAnswer: correctAnswer,
          textbookContent: textbookContent,
        });
        setFeedback({
          type: 'incorrect',
          message: feedbackResponse.explanation,
        });
      } catch (error) {
        console.error('Failed to get feedback', error);
        setFeedback({
          type: 'incorrect',
          message: 'Could not load explanation. The correct answer is highlighted above.',
        });
      } finally {
        setIsLoadingFeedback(false);
      }
    }
  };

  return (
    <Card className="shadow-sm transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Question {questionNumber}</CardTitle>
        <CardDescription className="text-base text-foreground/90 pt-2 leading-relaxed">{questionText}</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          onValueChange={handleValueChange}
          disabled={isAnswered}
          value={selectedAnswer ?? undefined}
          className="space-y-3"
        >
          {shuffledOptions.map((option, index) => (
            <Label
              key={index}
              htmlFor={`q${questionNumber}-o${index}`}
              className={`flex items-center space-x-3 p-4 rounded-md border-2 transition-all cursor-pointer has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70
                ${ isAnswered 
                    ? option === correctAnswer 
                        ? 'border-green-500 bg-green-500/10' 
                        : selectedAnswer === option 
                            ? 'border-destructive bg-destructive/10' 
                            : 'border-border'
                    : 'border-input hover:border-primary'
                }`
            }>
              <RadioGroupItem value={option} id={`q${questionNumber}-o${index}`} />
              <span>{option}</span>
            </Label>
          ))}
        </RadioGroup>

        {isLoadingFeedback && (
          <div className="mt-4 flex items-center text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating feedback...
          </div>
        )}

        {feedback && !isLoadingFeedback && (
          <Alert
            variant={feedback.type === 'incorrect' ? 'destructive' : 'default'}
            className={`mt-4 ${feedback.type === 'correct' ? 'border-green-500 text-green-800 dark:text-green-300 [&>svg]:text-green-600' : ''}`}
          >
            {feedback.type === 'correct' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <Lightbulb className="h-4 w-4" />
            )}
            <AlertTitle className="font-headline">
              {feedback.type === 'correct' ? 'Correct!' : 'Explanation'}
            </AlertTitle>
            <AlertDescription>
              {feedback.message}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
