'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Book, FileText } from 'lucide-react';
import { generateQuestionCards } from '@/ai/flows/generate-question-cards';
import type { QuestionWithAnswer } from '@/lib/types';
import { answerKeyPart1, answerKeyPart2 } from '@/lib/answer-key';

// Importing pdfjs-dist
import * as pdfjs from 'pdfjs-dist';

// This is a bit of a hack to get the worker to load in different environments.
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const formSchema = z.object({
  examFile: z.custom<FileList>().refine(files => files?.length > 0, 'Exam PDF/TXT is required.'),
  textbookFile: z.custom<FileList>().refine(files => files?.length > 0, 'Textbook PDF/TXT is required.'),
});

interface ExamSetupProps {
  onExamGenerated: (questions: QuestionWithAnswer[], textbookContent: string) => void;
  onGenerating: (isGenerating: boolean) => void;
}

export default function ExamSetup({ onExamGenerated, onGenerating }: ExamSetupProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });

  const extractTextFromFile = async (file: File): Promise<string> => {
    if (file.type === 'application/pdf') {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument(arrayBuffer).promise;
      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        fullText += textContent.items.map(item => ('str' in item ? item.str : '')).join(' ');
        fullText += '\n\n'; // Add space between pages
      }
      return fullText;
    } else {
      return file.text();
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    onGenerating(true);
    try {
      const examFile = values.examFile[0];
      const textbookFile = values.textbookFile[0];

      toast({
        title: 'Processing Files...',
        description: 'Extracting text from your documents. Please wait.',
      });

      const [examText, textbookText] = await Promise.all([
        extractTextFromFile(examFile),
        extractTextFromFile(textbookFile),
      ]);
      
      toast({
        title: 'Generating questions...',
        description: 'The AI is creating your interactive exam. This might take a moment.',
      });
      
      const generatedCards = await generateQuestionCards({ pdfText: examText });

      if (!generatedCards || generatedCards.length === 0) {
        throw new Error("Could not generate any question cards. Please check the exam file format.");
      }

      const questionsWithAnswers: QuestionWithAnswer[] = generatedCards.map((card, index) => {
        const questionNumber = card.id;
        const answerKey = card.part === 'Part I' ? answerKeyPart1 : answerKeyPart2;
        const correctLetter = answerKey[questionNumber];
        
        if (!correctLetter) {
            console.warn(`No answer key found for question ${questionNumber} in ${card.part}`);
            return null;
        }

        const optionMap: { [key: string]: string } = {
            'A': card.options[0],
            'B': card.options[1],
            'C': card.options[2],
            'D': card.options[3],
        };
        
        const correctAnswerText = optionMap[correctLetter];

        if (!correctAnswerText) {
            console.warn(`Could not find correct answer text for question ${questionNumber} with letter ${correctLetter}`);
            return null;
        }

        return {
          id: questionNumber,
          part: card.part,
          questionText: card.questionText,
          options: card.options,
          correctAnswer: correctAnswerText,
          explanation: `Explanation for question ${questionNumber}`
        };
      }).filter((q): q is QuestionWithAnswer => q !== null);
      
      if(questionsWithAnswers.length === 0){
        throw new Error("Generated questions do not have any valid answers. Please check the file and answer keys.");
      }

      onExamGenerated(questionsWithAnswers, textbookText);

    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: error instanceof Error ? error.message : 'Failed to set up the exam. Please try again.',
      });
      onGenerating(false);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-lg border-2 border-border/60">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create Your Exam</CardTitle>
        <CardDescription>Upload your materials to begin.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="examFile"
              render={({ field: { onChange, ...rest }}) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><FileText size={16}/> Exam Document (.pdf or .txt)</FormLabel>
                  <FormControl>
                    <Input type="file" accept=".pdf,.txt" onChange={e => onChange(e.target.files)} {...rest} disabled={isLoading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="textbookFile"
              render={({ field: { onChange, ...rest } }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><Book size={16}/> Reference/Textbook Document (.pdf or .txt)</FormLabel>
                  <FormControl>
                    <Input type="file" accept=".pdf,.txt" onChange={e => onChange(e.target.files)} {...rest} disabled={isLoading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Exam...
                </>
              ) : (
                'Generate Exam'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
