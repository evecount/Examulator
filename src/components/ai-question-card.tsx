
'use client';

import { useState } from 'react';
import type { AIGeneratedQuestion } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AIQuestionCardProps {
  question: AIGeneratedQuestion;
  onAnswered: (isCorrect: boolean) => void;
}

export default function AIQuestionCard({ question, onAnswered }: AIQuestionCardProps) {
  const { questionText, options } = question;
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const isAnswered = selectedOption !== null;

  const handleValueChange = (value: string) => {
    if (isAnswered) return;
    setSelectedOption(value);
    const selected = options.find(opt => opt.text === value);
    onAnswered(!!selected?.isCorrect);
  };

  const getOptionVariant = (option: AIGeneratedQuestion['options'][0]) => {
    if (!isAnswered) {
      return 'border-input hover:border-primary';
    }
    if (option.isCorrect) {
      return 'border-green-500 bg-green-500/10';
    }
    if (option.text === selectedOption) {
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
          value={selectedOption || undefined}
          className="space-y-3"
        >
          {options.map((option, index) => (
            <Label
              key={index}
              htmlFor={`ai-q-${index}`}
              className={cn(
                `flex flex-col items-start space-x-4 p-4 rounded-md border-2 transition-all cursor-pointer has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70`,
                getOptionVariant(option)
              )}
            >
              <div className="flex items-start w-full">
                <RadioGroupItem value={option.text} id={`ai-q-${index}`} />
                <span className="font-sans text-sm leading-relaxed ml-4 -mt-1">{option.text}</span>
              </div>
              {isAnswered && (
                <Alert
                  variant={option.isCorrect ? 'default' : 'destructive'}
                  className={`mt-4 w-full ${
                    option.isCorrect ? 'border-green-500/50 text-green-800 dark:text-green-300 [&>svg]:text-green-600' : 'border-destructive/50 text-destructive dark:text-red-400 [&>svg]:text-destructive'
                  }`}
                >
                  {option.isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  <AlertTitle className="font-headline">
                    {option.isCorrect ? 'Correct' : 'Incorrect'}
                  </AlertTitle>
                  <AlertDescription>
                    {option.explanation}
                  </AlertDescription>
                </Alert>
              )}
            </Label>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
