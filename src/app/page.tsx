
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, BrainCircuit, Target, Zap, Lightbulb, GraduationCap, Mail } from 'lucide-react';
import Link from 'next/link';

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

export default function MethodologyPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12 md:mb-16">
         <div className="mb-8 flex justify-center md:justify-start">
            <Link href="/cfmas" passHref>
                <Button variant="outline" size="icon">
                    <BookOpen className="h-5 w-5" />
                    <span className="sr-only">Exam Hub</span>
                </Button>
            </Link>
         </div>
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
          The EXAMULATOR Method
        </h1>
        <p className="text-primary mt-4 text-lg md:text-xl max-w-3xl mx-auto">
            A proven, accelerated learning system of spaced repetition + active recall + metacognition + AI-powered question generation all rolled into one.
        </p>
      </header>

      <div className="max-w-5xl mx-auto">
        
        <Card className="mb-12 bg-primary/5 border-primary/20">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center">
                    <GraduationCap className="mr-3 h-7 w-7 text-green-500"/>
                    A System That Adapts to You
                </CardTitle>
                <CardDescription>
                    Standardized learning archetypes (like Myers-Briggs, ADHD, or dyslexia) are often inaccurate because every person learns differently. The EXAMULATOR Method is a better system because it is dynamic to YOU. It builds a custom ML dataset of how you learn, creating a personalized pathway to mastery.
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

        <div className="text-center mb-12">
             <h2 className="font-headline text-3xl font-bold">Bespoke Learning Systems for Any Context</h2>
             <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">Because the system is dynamic, it can be adapted for executives, PhD candidates, corporate training programs, and young children with specific needs. We partner with parents, educators, and professionals to design and build custom, AI-powered learning systems for any curriculum.</p>
        </div>

        <Card className="text-center p-8">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Ready to Build a Custom Solution?</CardTitle>
                <CardDescription className="mt-2">
                    Whether it's for your child's school subjects, corporate training, or professional certifications, we can adapt our methodology to fit your needs.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Link href="https://www.linkedin.com/company/examulator/" passHref target="_blank" rel="noopener noreferrer">
                    <Button size="lg">
                        <Mail className="mr-2 h-4 w-4" />
                        Contact Us on LinkedIn to Get Started
                    </Button>
                </Link>
            </CardContent>
        </Card>

      </div>
      <footer className="mt-16 pt-8 border-t text-center text-muted-foreground">
          <h3 className="font-headline text-lg font-semibold text-foreground">Need a Custom Study System?</h3>
          <p className="mt-2 max-w-2xl mx-auto text-sm">
              The EXAMULATOR system is dynamic and can be adapted to grow with you, creating a custom ML dataset of how YOU learn. We build bespoke systems for both academic and professional contexts.
          </p>
          <p className="mt-4">
              <Link href="https://www.linkedin.com/company/examulator/" className="text-primary hover:underline font-semibold" target="_blank" rel="noopener noreferrer">
                  Contact Us to Build Your Custom Solution
              </Link>
          </p>
      </footer>
    </main>
  );
}

      
