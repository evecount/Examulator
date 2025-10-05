'use client';

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2, Lightbulb } from 'lucide-react';
import React from 'react';

interface QuestionCardProps {
  questionNumber: number;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  onAnswered: (isCorrect: boolean) => void;
}

type FeedbackState = {
  type: 'correct' | 'incorrect';
  message: string;
} | null;

const shuffleArray = <T,>(array: T[]): T[] => {
  const [shuffled, setShuffled] = useState<T[]>([]);

  useEffect(() => {
    setShuffled([...array].sort(() => Math.random() - 0.5));
  }, [array]);

  return shuffled;
};

const indexToLetter = (index: number) => String.fromCharCode(65 + index);

export default function QuestionCard({
  questionNumber,
  questionText,
  options,
  correctAnswer,
  explanation,
  onAnswered,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>(null);

  const shuffledOptions = useMemo(() => [...options].sort(() => Math.random() - 0.5), [options]);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setFeedback(null);
  }, [questionNumber]);


  const handleValueChange = (value: string) => {
    if (isAnswered) return;

    setSelectedAnswer(value);
    setIsAnswered(true);
    const isCorrect = value === correctAnswer;
    onAnswered(isCorrect);

    if (isCorrect) {
      setFeedback({ type: 'correct', message: 'Correct! Well done.' });
    } else {
      setFeedback({ type: 'incorrect', message: explanation });
    }
  };
  
  const ExplanationWithMarkdown = ({ text }: { text: string }) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return (
      <p>
        {parts.map((part, index) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={index}>{part.slice(2, -2)}</strong>
          ) : (
            part
          )
        )}
      </p>
    );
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
          {shuffledOptions.map((option, index) => {
            const originalIndex = options.indexOf(option);
            return (
            <Label
              key={index}
              htmlFor={`q${questionNumber}-o${index}`}
              className={`flex items-center space-x-3 p-4 rounded-md border-2 transition-all cursor-pointer has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70
                ${
                  isAnswered
                    ? option === correctAnswer
                      ? 'border-green-500 bg-green-500/10'
                      : selectedAnswer === option
                      ? 'border-destructive bg-destructive/10'
                      : 'border-border'
                    : 'border-input hover:border-primary'
                }`}
            >
              <RadioGroupItem value={option} id={`q${questionNumber}-o${index}`} />
              <span className="font-mono text-indigo-600 mr-2">{indexToLetter(originalIndex)}.</span>
              <span>{option}</span>
            </Label>
          )})}
        </RadioGroup>

        {feedback && (
          <Alert
            variant={feedback.type === 'incorrect' ? 'destructive' : 'default'}
            className={`mt-4 ${
              feedback.type === 'correct' ? 'border-green-500 text-green-800 dark:text-green-300 [&>svg]:text-green-600' : ''
            }`}
          >
            {feedback.type === 'correct' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <Lightbulb className="h-4 w-4" />
            )}
            <AlertTitle className="font-headline">{feedback.type === 'correct' ? 'Correct!' : 'Explanation'}</AlertTitle>
            <AlertDescription>
                <ExplanationWithMarkdown text={feedback.message} />
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
