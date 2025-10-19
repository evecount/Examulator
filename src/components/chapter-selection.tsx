
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Brain, Sparkles } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface ChapterSelectionProps {
  availableChapters: string[];
  selectedChapters: string[];
  onSelectionChange: (chapters: string[]) => void;
  onStartQuiz: () => void;
  onGoBack: () => void;
}

export default function ChapterSelection({
  availableChapters,
  selectedChapters,
  onSelectionChange,
  onStartQuiz,
  onGoBack,
}: ChapterSelectionProps) {
  const handleChapterToggle = (chapter: string) => {
    const newSelection = selectedChapters.includes(chapter)
      ? selectedChapters.filter((c) => c !== chapter)
      : [...selectedChapters, chapter];
    onSelectionChange(newSelection);
  };

  const handleSelectAll = () => {
    if (selectedChapters.length === availableChapters.length) {
      onSelectionChange([]);
    } else {
      onSelectionChange(availableChapters);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl border-primary/20">
      <CardHeader className="text-center">
        <Brain className="mx-auto h-12 w-12 text-primary" />
        <CardTitle className="font-headline text-2xl mt-4">AI Speed Quiz Setup</CardTitle>
        <CardDescription className="text-muted-foreground pt-2">
          Focus the AI on your weak spots. Select the chapters you struggled with, or leave blank to get questions from all topics.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-end">
            <Button variant="link" onClick={handleSelectAll}>
                {selectedChapters.length === availableChapters.length ? 'Deselect All' : 'Select All'}
            </Button>
        </div>
        <ScrollArea className="h-72 w-full rounded-md border p-4">
            <div className="space-y-4">
            {availableChapters.map((chapter) => (
                <div key={chapter} className="flex items-center space-x-3">
                <Checkbox
                    id={`chapter-${chapter}`}
                    checked={selectedChapters.includes(chapter)}
                    onCheckedChange={() => handleChapterToggle(chapter)}
                />
                <Label
                    htmlFor={`chapter-${chapter}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex-1 cursor-pointer"
                >
                    {chapter}
                </Label>
                </div>
            ))}
            </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row gap-4">
        <Button onClick={onGoBack} variant="outline" className="w-full sm:w-auto">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Selection
        </Button>
        <Button onClick={onStartQuiz} className="w-full sm:w-auto flex-grow bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
          <Sparkles className="mr-2 h-4 w-4" />
          Start Focused AI Quiz
        </Button>
      </CardFooter>
    </Card>
  );
}
