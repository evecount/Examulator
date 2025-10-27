
'use client';

import { useState, useEffect, useMemo } from 'react';
import type { QuestionWithAnswer } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import React from 'react';

interface QuestionCardProps {
  question: QuestionWithAnswer;
  onAnswered: (selectedAnswer: string, isCorrect: boolean) => void;
  textbookContent: string; // Keep for potential future use or simple explanations
  userAnswer?: string; // The answer selected by the user
}

// Helper function to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};


export default function QuestionCard({
  question,
  onAnswered,
  userAnswer,
}: QuestionCardProps) {
  const { id: questionId, questionText, options, correctAnswer, explanation } = question;
  const isAnswered = userAnswer !== undefined;

  const shuffledOptions = useMemo(() => shuffleArray(options), [options]);

  const handleValueChange = (value: string) => {
    if (isAnswered) return;
    const isCorrect = value === correctAnswer;
    onAnswered(value, isCorrect);
  };

  const getOptionVariant = (option: string) => {
    if (!isAnswered) {
      return 'border-input hover:border-primary';
    }
    if (option === correctAnswer) {
      return 'border-green-500 bg-green-500/10';
    }
    if (option === userAnswer) {
      return 'border-destructive bg-destructive/10';
    }
    return 'border-border';
  };

  return (
    <Card className="shadow-sm transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Question</CardTitle>
        <CardDescription className="text-base text-foreground/90 pt-2 leading-relaxed">{questionText}</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          onValueChange={handleValueChange}
          disabled={isAnswered}
          value={userAnswer}
          className="space-y-3"
        >
          {shuffledOptions.map((option, index) => (
            <Label
              key={index}
              htmlFor={`q${questionId}-o${index}`}
              className={`flex items-start space-x-4 p-4 rounded-md border-2 transition-all cursor-pointer has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70 ${getOptionVariant(option)}`}
            >
              <RadioGroupItem value={option} id={`q${questionId}-o${index}`} />
              <div className="flex flex-col -mt-1">
                <span className="font-sans text-sm leading-relaxed">{option}</span>
              </div>
            </Label>
          ))}
        </RadioGroup>

        {isAnswered && (
          <Alert
            variant={userAnswer === correctAnswer ? 'default' : 'destructive'}
            className={`mt-6 ${
              userAnswer === correctAnswer ? 'border-green-500 text-green-800 dark:text-green-300 [&>svg]:text-green-600' : ''
            }`}
          >
            {userAnswer === correctAnswer ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            <AlertTitle className="font-headline">
              {userAnswer === correctAnswer ? 'Correct!' : 'Incorrect'}
            </AlertTitle>
            <AlertDescription>
              {userAnswer !== correctAnswer && (
                <p className="mb-2">
                  The correct answer is: <strong>{correctAnswer}</strong>
                </p>
              )}
               <p>{explanation}</p>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}

    