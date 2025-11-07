
'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, FileUp, BookText } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import { AIGeneratedQuestion } from '@/lib/types';
import { generateQuestion } from '@/ai/flows/generate-question-flow';
import AIQuestionCard from '@/components/ai-question-card';

// Set worker source for pdf.js
if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
}

export default function CustomExamPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parsedText, setParsedText] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [topic, setTopic] = useState('');
  const [examId, setExamId] = useState('custom'); // Or let user specify
  const [generatedQuestion, setGeneratedQuestion] = useState<AIGeneratedQuestion | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
      setParsedText(null);
      setGeneratedQuestion(null);
    }
  };

  const handleParsePdf = useCallback(async () => {
    if (!file) {
      toast({ variant: 'destructive', title: 'No file selected' });
      return;
    }

    setIsParsing(true);
    setParsedText(null);
    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        if (event.target?.result) {
          const typedArray = new Uint8Array(event.target.result as ArrayBuffer);
          const pdf = await pdfjsLib.getDocument(typedArray).promise;
          let fullText = '';
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            fullText += textContent.items.map(item => 'str' in item ? item.str : '').join(' ');
            fullText += '\n';
          }
          setParsedText(fullText);
          toast({ title: 'PDF Parsed Successfully!', description: `Extracted text from ${pdf.numPages} pages.` });
        }
      };
      reader.onerror = () => {
          throw new Error('Error reading the file.');
      }
      reader.readAsArrayBuffer(file);
    } catch (error) {
      console.error('Error parsing PDF:', error);
      toast({ variant: 'destructive', title: 'PDF Parsing Failed', description: 'Please try another file.' });
    } finally {
      setIsParsing(false);
    }
  }, [file, toast]);

  const handleGenerateQuestion = async () => {
      if (!parsedText || !topic) {
          toast({ variant: 'destructive', title: 'Missing Information', description: 'Please ensure your PDF is parsed and you have entered a topic.' });
          return;
      }
      setIsGenerating(true);
      setGeneratedQuestion(null);
      try {
          const question = await generateQuestion({
              topic,
              textbookContent: parsedText,
              examId,
          });
          setGeneratedQuestion(question);
      } catch (error) {
          console.error("Failed to generate question:", error);
          toast({
              variant: 'destructive',
              title: 'Error Generating Question',
              description: 'The AI failed to generate a question. Please try again.',
          });
      } finally {
          setIsGenerating(false);
      }
  };

  const handleAnswered = () => {
    // For now, we can just toast a message. In the future, we could chain questions.
    toast({ title: "Answer recorded!" });
  };


  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          Custom Exam Builder
        </h1>
        <p className="text-primary mt-2 text-lg">
          Upload your study materials and let our AI create practice questions for you.
        </p>
      </header>

      <div className="max-w-3xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileUp className="h-6 w-6" /> Step 1: Upload Your Document
            </CardTitle>
            <CardDescription>Select a PDF file containing your study notes or textbook chapter.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="pdf-upload">PDF Document</Label>
              <Input id="pdf-upload" type="file" accept=".pdf" onChange={handleFileChange} />
            </div>
            {file && (
              <Button onClick={handleParsePdf} disabled={isParsing}>
                {isParsing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BookText className="mr-2 h-4 w-4" />}
                {isParsing ? 'Parsing PDF...' : 'Parse PDF Content'}
              </Button>
            )}
          </CardContent>
        </Card>

        {parsedText && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" /> Step 2: Generate a Question
              </CardTitle>
              <CardDescription>Provide a topic from your document, and the AI will generate a relevant multiple-choice question.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Question Topic</Label>
                <Textarea
                  id="topic"
                  placeholder="e.g., 'The principle of Utmost Good Faith' or 'Calculating Debt Service Ratio'"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>
              <Button onClick={handleGenerateQuestion} disabled={isGenerating || !topic}>
                {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {isGenerating ? 'Generating...' : 'Generate Question'}
              </Button>
            </CardContent>
          </Card>
        )}

        {isGenerating && (
             <div className="flex flex-col items-center justify-center text-center p-8 min-h-[300px]">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Generating your question...</p>
                <p className="text-muted-foreground">The AI is reading your document. This may take a moment.</p>
            </div>
        )}

        {generatedQuestion && (
            <AIQuestionCard question={generatedQuestion} onAnswered={handleAnswered} />
        )}
      </div>
    </main>
  );
}
