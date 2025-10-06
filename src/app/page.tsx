
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookCopy } from 'lucide-react';
import Link from 'next/link';

const exams = [
  { name: 'RES5: Rules, Ethics and Skills for Financial Advisory Services', id: 'res5', description: 'Mock exams and study tools for RES5.' },
  { name: 'M9: Life Insurance and Investment-Linked Policies', id: 'm9', description: 'Life Insurance and Investment-Linked Policies.' },
  { name: 'M9A: Life Insurance and Investment-Linked Policies II', id: 'm9a', description: 'Life Insurance and Investment-Linked Policies II.' },
  { name: 'HI: Health Insurance', id: 'hi', description: 'Health Insurance.' },
];

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          Financial Exams Study Hub
        </h1>
        <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
          <BookCopy className="w-5 h-5 mr-2" />
          Your central place for exam preparation.
        </p>
      </header>
      
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exams.map((exam) => {
            return (
              <Card key={exam.name} className={'hover:border-primary/50 hover:shadow-md transition-all flex flex-col'}>
                <CardHeader>
                  <CardTitle className="font-headline">{exam.name}</CardTitle>
                  <CardDescription>{exam.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end">
                  <Link href={`/exam/${exam.id}`} passHref className="w-full">
                    <Button className="w-full">
                      Go to Exam
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </main>
  );
}
