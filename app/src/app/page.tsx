
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookCopy, DollarSign, BookMarked } from 'lucide-react';
import Link from 'next/link';

const menuItems = [
  { name: 'RES5: Rules, Ethics and Skills for Financial Advisory Services', id: 'res5', description: 'Mock exams and study tools for RES5.', href: '/exam/res5' },
  { name: 'M9: Life Insurance and Investment-Linked Policies', id: 'm9', description: 'Life Insurance and Investment-Linked Policies.', href: '/exam/m9' },
  { name: 'M9A: Life Insurance and Investment-Linked Policies II', id: 'm9a', description: 'Life Insurance and Investment-Linked Policies II.', href: '/exam/m9a' },
  { name: 'HI: Health Insurance', id: 'hi', description: 'Health Insurance.', href: '/exam/hi' },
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
          {menuItems.map((item) => (
            <Card key={item.name} className={'hover:border-primary/50 hover:shadow-md transition-all flex flex-col'}>
              <CardHeader>
                <CardTitle className="font-headline">{item.name}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end">
                <Link href={item.href} passHref className="w-full">
                  <Button className="w-full">
                    Go to Exam
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
           <Card className={'hover:border-primary/50 hover:shadow-md transition-all flex flex-col'}>
              <CardHeader>
                <CardTitle className="font-headline flex items-center"><BookMarked className="mr-3 h-6 w-6 text-blue-600"/>Financial Ratios</CardTitle>
                <CardDescription>A master guide to key financial ratios for RES5 Chapter 23.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end">
                <Link href="/ratios" passHref className="w-full">
                  <Button className="w-full" variant="secondary">
                    View Ratios Guide
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
           <Card className={'hover:border-primary/50 hover:shadow-md transition-all flex flex-col'}>
              <CardHeader>
                <CardTitle className="font-headline flex items-center"><DollarSign className="mr-3 h-6 w-6 text-green-600"/>CPF & SRS Reference</CardTitle>
                <CardDescription>A master guide to all Central Provident Fund (CPF) and Supplementary Retirement Scheme (SRS) rules.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end">
                <Link href="/cpf" passHref className="w-full">
                  <Button className="w-full" variant="secondary">
                    View CPF Guide
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
        </div>
      </div>
    </main>
  );
}
