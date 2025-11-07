
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Brain, FileText, Percent, User, Download, ShieldCheck, Zap, MonitorPlay, UploadCloud } from 'lucide-react';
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

export default function CfmasHubPage() {
  const { user, loading } = useUser();

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center my-16">
            <div className="text-left">
                <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                    CFMAS Guaranteed: Pass RES5, M9, M9A & HI in 27 Days.
                </h1>
                <p className="text-muted-foreground mt-4 text-lg max-w-xl">Your Personal AI Study Fellow That Adapts to You and Eliminates Rote Learning.</p>
                 <div className="mt-6 flex gap-4">
                    <Link href="#exam-hub" passHref>
                        <Button size="lg" className="text-base">
                            Try a Mock Exam <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                    <Link href="/methodology/assessment" passHref>
                        <Button size="lg" variant="outline" className="text-base">
                           Take the AI Diagnostic
                        </Button>
                    </Link>
                 </div>
            </div>
            <Card className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white p-8 shadow-2xl w-full rounded-2xl">
                 <CardHeader>
                    <CardTitle className="font-headline text-3xl font-bold">The EXAMULATOR Method</CardTitle>
                    <CardDescription className="text-purple-200">A smarter way to learn, built on four pillars of cognitive science and AI.</CardDescription>

                </CardHeader>
                <CardContent className="text-left space-y-4">
                    <div className="flex items-start gap-3">
                        <Zap className="h-6 w-6 text-yellow-300 mt-1"/>
                        <div>
                            <h4 className="font-bold">AI-Powered Dynamic Questions</h4>
                            <p className="text-sm text-purple-200">Our AI doesn't just test you; it teaches you why wrong answers are wrong, creating an unbreakable foundation of knowledge.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3">
                        <Brain className="h-6 w-6 text-yellow-300 mt-1"/>
                        <div>
                            <h4 className="font-bold">Adaptive Knowledge Gap Training</h4>
                            <p className="text-sm text-purple-200">The system identifies your weak spots and generates personalized quizzes to turn them into strengths, dynamically.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>


        <div className="mb-16">
            <div className="text-center mb-8">
                <h2 className="font-headline text-3xl font-bold">Free Study Aids</h2>
                <p className="text-muted-foreground mt-2">Get a head start with our free, high-value study materials.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                <Link href="/res5-numerics" passHref>
                    <Card className="h-full flex flex-col bg-amber-50 hover:border-amber-500 hover:shadow-lg transition-all group border-amber-200">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                        <Download className="w-6 h-6 text-amber-600 group-hover:scale-110 transition-transform" />
                        Free RES5 Numerical List
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <CardDescription>A must-have study aid covering all the key numbers for the RES5 exam.</CardDescription>
                    </CardContent>
                    </Card>
                </Link>
                <Link href="/flashcards" passHref>
                    <Card className="h-full flex flex-col bg-sky-50 hover:border-sky-500 hover:shadow-lg transition-all group border-sky-200">
                        <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                            <Brain className="w-6 h-6 text-sky-600 group-hover:scale-110 transition-transform" />
                            Free 100 Flashcards
                        </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                        <CardDescription>Get a deck of 100 flashcards covering 25 questions from each of the 4 main exams.</CardDescription>
                        </CardContent>
                    </Card>
                </Link>
            </div>
        </div>

      <div className="max-w-5xl mx-auto">
        <div className="space-y-12">
            <div id="exam-hub">
                <div className="text-center mb-8">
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
                   <Link href="/custom-exam" passHref>
                      <Card className="h-full flex flex-col bg-green-50 border-green-200 hover:border-green-500 hover:shadow-lg transition-all group">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-3">
                            <UploadCloud className="w-6 h-6 text-green-600 group-hover:scale-110 transition-transform" />
                            Custom Exam Builder
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          <CardDescription>Upload your own PDF study notes to generate a personalized practice exam.</CardDescription>
                        </CardContent>
                      </Card>
                    </Link>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}
