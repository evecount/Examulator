
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, BrainCircuit, Target, Zap, Lightbulb, GraduationCap, Mail, Home } from 'lucide-react';
import Link from 'next/link';

const learningPillars = [
    {
        title: '1. Finding the Real Problem',
        description: "Instead of just memorizing, our system finds the few key ideas that are causing the most trouble. We build a strong foundation by making sure the hardest parts are understood first.",
        icon: BrainCircuit
    },
    {
        title: '2. Building Real Confidence',
        description: 'Our system uses practice sessions that are slightly harder than the real test. This builds resilience and makes any actual exam feel much easier, reducing anxiety and boosting confidence.',
        icon: Target
    },
    {
        title: '3. Learning from Mistakes, Instantly',
        description: 'Our AI doesn\'t just say an answer is wrong; it explains *why*. This turns every mistake into a valuable lesson, ensuring you understand the concept, not just the answer.',
        icon: Zap
    },
    {
        title: '4. Personalized Training for Weak Spots',
        description: 'After a practice test, our system knows exactly where you need help. The AI creates a custom quiz focused only on those weak areas, turning them into strengths.',
        icon: Lightbulb
    }
]

export default function LearnPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12 md:mb-16">
         <div className="mb-8 flex justify-center">
            <Link href="/" passHref>
                <Button variant="outline">
                    <Home className="h-5 w-5 mr-2" />
                    Go to Exam Hub
                </Button>
            </Link>
         </div>
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
          Why Is Learning So Hard?
        </h1>
        <p className="text-primary mt-4 text-lg md:text-xl max-w-3xl mx-auto">
            It doesn't have to be. Our system was born from a simple idea: every student learns differently. We use AI to create a personalized path to mastery that adapts to your unique needs.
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
                    Standardized learning can be frustrating. The EXAMULATOR Method is a better system because it is dynamic. It learns how you learn, creating a personalized pathway to true understanding and confidence.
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
             <h2 className="font-headline text-3xl font-bold">Ready to Start Learning Smarter?</h2>
             <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">Take our diagnostic assessment to discover your unique learning style and see how our AI can build a personalized path to success for you or your child.</p>
                <Link href="/methodology/assessment" passHref className="mt-6 inline-block">
                    <Button size="lg" variant="default" className="text-base">
                      Take the Bias-Free Diagnostic Now <Zap className="ml-2 h-5 w-5" />
                    </Button>
                </Link>
        </div>

        <Card className="text-center p-8">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Bespoke Learning Systems</CardTitle>
                <CardDescription className="mt-2">
                    Because our system is dynamic, it can be adapted for any curriculum—from primary school subjects to university entrance exams. We partner with parents and educators to design and build custom, AI-powered learning systems.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Link href="https://www.linkedin.com/company/examulator/" passHref target="_blank" rel="noopener noreferrer">
                    <Button size="lg">
                        <Mail className="mr-2 h-4 w-4" />
                        Contact Us on LinkedIn for Custom Solutions
                    </Button>
                </Link>
            </CardContent>
        </Card>

      </div>
    </main>
  );
}
