
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Brain, FileText, Percent, User, Download } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';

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
  const { user, loading } = useUser();

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="flex justify-between items-center mb-12 md:mb-16">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
            The EXAMULATOR
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">Pass the CFMAS RES5, M9, M9A and HI exams in one month.</p>
        </div>
        <div>
          {loading ? (
             <Button variant="outline" size="icon" disabled>
                <User className="h-5 w-5" />
             </Button>
          ) : user && !user.isAnonymous ? (
            <Link href="/profile" passHref>
               <Button variant="outline" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          ) : (
            <Link href="/login" passHref>
               <Button>Login / Sign Up</Button>
            </Link>
          )}
        </div>
      </header>

      <div className="max-w-5xl mx-auto">
        
        {!user || (user.isAnonymous && !loading) ? (
            <Card className="mb-12 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-center p-8">
                <CardContent className="p-0">
                    <h2 className="font-headline text-3xl font-bold">Find Your Weakness</h2>
                    <p className="mt-2 text-purple-200">Take our free 3-minute assessment to diagnose your learning style and see how the EXAMULATOR can help you pass.</p>
                    <Link href="/survey" passHref className="mt-6 inline-block">
                        <Button size="lg" variant="secondary" className="text-base">
                          Start Your Free Preview <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        ) : null}

        <div className="text-center mb-12">
             <h2 className="font-headline text-3xl font-bold">Exam Hub</h2>
             <p className="text-muted-foreground mt-2">Select an exam or reference guide to begin.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {examLinks.map((exam) => (
            <Link key={exam.id} href={`/exam/${exam.id}`} passHref>
              <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <exam.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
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
              <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <ref.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                    {ref.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{ref.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}

           <Link href="/free-download" passHref>
              <Card className="h-full flex flex-col bg-amber-50 hover:border-amber-500 hover:shadow-lg transition-all group border-amber-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Download className="w-6 h-6 text-amber-600 group-hover:scale-110 transition-transform" />
                    Free RES5 Study Aid
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>Get our "dynamite" numerical list for the RES5 exam in exchange for your email.</CardDescription>
                </CardContent>
              </Card>
            </Link>
        </div>
      </div>
      
      <footer className="mt-16 pt-8 border-t text-center text-muted-foreground">
          <h3 className="font-headline text-lg font-semibold text-foreground">Need a Custom Study System?</h3>
          <p className="mt-2 max-w-2xl mx-auto text-sm">
              The EXAMULATOR system is dynamic because it adapts to YOU. We build bespoke systems by tailoring the learning journey to the individual, not just the subject matter, for both academic and professional contexts.
          </p>
          <p className="mt-4">
              <Link href="/methodology" className="text-primary hover:underline font-semibold flex items-center justify-center gap-2">
                  <Brain className="w-4 h-4" />
                  Discover the Methodology & Our Custom Solutions
              </Link>
          </p>
      </footer>
    </main>
  );
}
