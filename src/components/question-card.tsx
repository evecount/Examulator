'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2, Lightbulb, Loader2 } from 'lucide-react';
import React from 'react';
import { provideImmediateFeedback } from '@/ai/flows/provide-immediate-feedback';
import { Button } from './ui/button';

interface QuestionCardProps {
  questionNumber: number;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  onAnswered: (isCorrect: boolean) => void;
  textbookContent: string;
}

type FeedbackState = {
  type: 'correct' | 'incorrect';
  message: string;
} | null;

const indexToLetter = (index: number) => String.fromCharCode(65 + index);

export default function QuestionCard({
  questionNumber,
  questionText,
  options,
  correctAnswer,
  explanation,
  onAnswered,
  textbookContent,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setFeedback(null);
    setIsGeneratingFeedback(false);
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
      // For incorrect answers, we'll show a loading state first
      setFeedback({ type: 'incorrect', message: '' });
      // We don't generate feedback automatically anymore
    }
  };

  const getFeedback = async () => {
    if (!selectedAnswer || selectedAnswer === correctAnswer) return;

    setIsGeneratingFeedback(true);
    try {
      const result = await provideImmediateFeedback({
        question: questionText,
        selectedAnswer,
        correctAnswer,
        textbookContent,
      });
      setFeedback({ type: 'incorrect', message: result.explanation });
    } catch (error) {
      console.error("Failed to generate feedback:", error);
      setFeedback({ type: 'incorrect', message: "Sorry, I couldn't generate feedback for this question." });
    } finally {
      setIsGeneratingFeedback(false);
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
          {options.map((option, index) => {
            return (
            <Label
              key={index}
              htmlFor={`q${questionNumber}-o${index}`}
              className={`flex items-start space-x-3 p-4 rounded-md border-2 transition-all cursor-pointer has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70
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
              <div className="flex flex-col">
                <span className="font-mono text-indigo-600 mr-2">{indexToLetter(index)}.</span>
                <span>{option}</span>
              </div>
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
                {feedback.message ? (
                  <ExplanationWithMarkdown text={feedback.message} />
                ) : (
                  <div>
                    <Button onClick={getFeedback} disabled={isGeneratingFeedback} size="sm" variant="destructive">
                      {isGeneratingFeedback ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Generating Explanation...
                        </>
                      ) : (
                        'Show me why'
                      )}
                    </Button>
                  </div>
                )}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
