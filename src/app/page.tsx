
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BookOpen, FileText, Percent, Zap, BrainCircuit, Target, CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react';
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

const learningPillars = [
    {
        title: '1. Concept Bottleneck Identification',
        description: "Instead of linear memorization, we actively identify and link concepts that connect chapters and often trip students up. It's metacognitive learning at a higher level.",
        icon: BrainCircuit
    },
    {
        title: '2. Harder-Than-Real Mock Exams',
        description: 'By making practice harder than the actual test, the real exam feels easier. Using AI to generate questions from real exam references and textbook content ensures you cover the full scope while testing for deeper understanding.',
        icon: Target
    },
    {
        title: '3. AI-Powered Dynamic Questions',
        description: 'Our Genkit-powered workflow dynamically regenerates questions, with multiple-choice options that explain not just why an answer is right, but also why the others are wrong, solidifying your knowledge.',
        icon: Zap
    },
    {
        title: '4. Adaptive Knowledge Gap Training',
        description: 'Failed an exam? Our AI Speed Quiz adapts to you. Tell it which chapters you were weak in, and it will generate a targeted quiz to turn your specific knowledge gaps into strengths.',
        icon: Lightbulb
    }
]

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12 md:mb-16">
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
          The Examplify Method
        </h1>
        <p className="text-primary mt-4 text-lg md:text-xl max-w-3xl mx-auto">
            A proven, accelerated learning system of spaced repetition + active recall + metacognition + AI-powered question generation all rolled into one.
        </p>
        <p className="text-muted-foreground mt-2 text-base md:text-lg">
            Pass the CFMAS RES5, M9, M9A and HI in one month.
        </p>
      </header>

      <div className="max-w-5xl mx-auto">
        
        <Card className="mb-12 bg-primary/5 border-primary/20">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center">
                    <CheckCircle className="mr-3 h-7 w-7 text-green-500"/>
                    A Sophisticated Learning System
                </CardTitle>
                <CardDescription>
                    This app isn't just a collection of questions. It's a tool built around identifying and overcoming the key failure points of traditional studying. Here's how it works:
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {learningPillars.map((pillar) => (
                    <div key={pillar.title} className="p-4 rounded-lg">
                        <pillar.icon className="w-10 h-10 text-primary mb-3"/>
                        <h3 className="font-headline text-lg font-semibold mb-2">{pillar.title}</h3>
                        <p className="text-sm text-muted-foreground">{pillar.description}</p>
                    </div>
                ))}
            </CardContent>
        </Card>

        <div className="mb-12">
            <Card className="border-amber-500/50 bg-amber-500/5">
                 <CardHeader>
                    <CardTitle className="font-headline text-xl flex items-center">
                        <AlertTriangle className="mr-3 h-6 w-6 text-amber-600"/>
                        Important Disclaimer
                    </CardTitle>
                 </CardHeader>
                 <CardContent>
                    <p className="text-amber-800 dark:text-amber-300">
                        Examplify is a powerful supplementary study guide, but it is not a replacement for official course materials. To succeed, you **must** read your textbooks and complete the mock exams provided by your learning institution. Our app works by helping you ratify and deepen the knowledge you gain from those primary sources.
                    </p>
                 </CardContent>
            </Card>
        </div>


        <div className="text-center mb-12">
             <h2 className="font-headline text-3xl font-bold">Get Started</h2>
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
        </div>
      </div>
      
      <footer className="mt-16 pt-8 border-t text-center text-muted-foreground">
          <h3 className="font-headline text-lg font-semibold text-foreground">Need a Custom Study System?</h3>
          <p className="mt-2 max-w-2xl mx-auto text-sm">
              We can create custom, AI-powered study systems for both academic and professional contexts. If you have a curriculum that needs mastering, let's talk.
          </p>
          <p className="mt-4">
              <Link href="#" className="text-primary hover:underline font-semibold">
                  Contact us on LinkedIn
              </Link>
          </p>
      </footer>
    </main>
  );
}
