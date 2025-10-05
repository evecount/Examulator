'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

interface ExamSelectionProps {
  onSelectPart: (part: 'part1' | 'part2') => void;
  partOneCount: number;
  partTwoCount: number;
}

export default function ExamSelection({ onSelectPart, partOneCount, partTwoCount }: ExamSelectionProps) {
  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <Card className="shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-primary">
        <CardHeader className="text-center">
          <FileText className="mx-auto h-12 w-12 text-primary mb-4" />
          <CardTitle className="font-headline text-2xl">Part 1</CardTitle>
          <CardDescription>{partOneCount} Questions</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button size="lg" onClick={() => onSelectPart('part1')}>
            Start Part 1
          </Button>
        </CardContent>
      </Card>
      <Card className="shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-primary">
        <CardHeader className="text-center">
          <FileText className="mx-auto h-12 w-12 text-primary mb-4" />
          <CardTitle className="font-headline text-2xl">Part 2</CardTitle>
          <CardDescription>{partTwoCount} Questions</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button size="lg" onClick={() => onSelectPart('part2')}>
            Start Part 2
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
