'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BookOpen, FileText, Percent } from 'lucide-react';
import Link from 'next/link';

const examLinks = [
  { id: 'res5', name: 'RES5 Exam', icon: BookOpen },
  { id: 'm9a', name: 'M9A Exam', icon: BookOpen },
  { id: 'm9', name: 'M9 Exam', icon: BookOpen },
  { id: 'hi', name: 'HI Exam', icon: BookOpen },
];

const referenceLinks = [
  { href: '/cpf', name: 'CPF Reference', description: 'Key facts for CPF & related schemes.', icon: FileText },
  { href: '/ratios', name: 'Financial Ratios', description: 'Essential personal finance ratios for client analysis.', icon: Percent },
]

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          Examplify Hub
        </h1>
        <p className="text-indigo-600 mt-2 text-lg">
          Your central place for mock exams and study guides.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
        {examLinks.map((exam) => (
          <Link key={exam.id} href={`/exam/${exam.id}`} passHref>
            <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <exam.icon className="w-6 h-6 text-primary" />
                  {exam.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>Practice questions and materials for the {exam.name}.</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}

        {referenceLinks.map((ref) => (
          <Link key={ref.href} href={ref.href} passHref>
            <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <ref.icon className="w-6 h-6 text-primary" />
                  {ref.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{ref.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
