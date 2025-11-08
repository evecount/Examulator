
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Microscope, Target, Zap, Home } from 'lucide-react';
import Link from 'next/link';

const threePhaseMandate = [
    {
        title: 'Phase 1: The High-Dissonance Diagnostic',
        description: 'Instead of a "style" survey, our diagnostic (the Bias-Free AI Diagnostic) tests your actual cognitive preferences. It uses "dissonance" to see how you handle different types of information (e.g., Precision vs. Breadth, Conceptual vs. Rote). This forms the initial hypothesis of your learning model.',
        icon: Target,
        link: '/diagnostic/assessment'
    },
    {
        title: 'Phase 2: Adaptive Intervention & Elicitation',
        description: "Once we have a hypothesis, the engine validates it. The AI Study Fellow deploys adaptive interventions. If you're stuck, it won't just give you the answer. It might show you a comparison table or pose a “why” question to force conceptual thinking—all while observing your response. This is our Behavioral Scaffolding for diverse learners (ADHD/ESL).",
        icon: Zap,
        link: '/custom-exam'
    },
    {
        title: 'Phase 3: The Validation & Observation Loop',
        description: "The engine continuously monitors your behavior (fatigue, error patterns) to find empirical proof of what works. When it finds a method that measurably accelerates your learning, it 'validates' that intervention and makes it a permanent part of your Personalized Learning Profile (PLP).",
        icon: Microscope,
        link: '/research'
    }
]

export default function MethodologyPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12 md:mb-16">
         <div className="mb-8 flex justify-center">
            <Link href="/" passHref>
                <Button variant="outline">
                    <Home className="h-5 w-5 mr-2" />
                    Back to Main Hub
                </Button>
            </Link>
         </div>
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
          The $60B "Learning Styles" Market is a Myth.
        </h1>
        <h2 className="text-primary mt-4 text-lg md:text-xl font-semibold max-w-3xl mx-auto">
            We're building the empirical pipeline to prove what actually works.
        </h2>
      </header>

      <div className="max-w-4xl mx-auto">
        
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 text-lg">
            <div className="space-y-4 text-muted-foreground">
                 <h3 className="font-headline text-2xl font-bold text-foreground">The Problem: The "Neuromyth" You're Paying For</h3>
                <p>For 30 years, the education industry has been built on a framework of "learning styles". We've been told to find out if we're "visual," "auditory," or "kinesthetic" learners.</p>
                <p>Here's the truth: As robust scientific evidence shows, there is **zero empirical proof** that tailoring instruction to these *self-reported* styles improves learning outcomes.</p>
                <p>And yet, the market is *already paying* for these broken tools. Customers are charged **$35 or more** for a simple "self-reflective" survey.</p>
                <p className="font-semibold text-destructive">We are spending billions of dollars on guesswork.</p>
            </div>
             <div className="space-y-4 text-muted-foreground">
                 <h3 className="font-headline text-2xl font-bold text-foreground">Our Solution: We Don't Guess. We Observe.</h3>
                <p>Our system is fundamentally different. It's not built on *self-reported preferences*. It's built on **empirical, behavioral data.**</p>
                <p>We are not asking you if you *think* you're a "visual learner." We are **"reverse-engineering your human neural network."**</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Where do you hesitate?</li>
                    <li>What concepts do you consistently fail?</li>
                    <li>Do you respond better to a comparison table or a dense paragraph?</li>
                    <li>Do you show signals of fatigue or frustration?</li>
                </ul>
                <p className="font-semibold text-primary">We are a system that **studies the act of studying itself** to find *your* unique, optimal path to mastery.</p>
            </div>
        </section>

        <section className="mb-16">
            <div className="text-center mb-12">
                 <h2 className="font-headline text-3xl font-bold">Our Proprietary Method: The 3-Phase ML Mandate</h2>
                 <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">We have architected a proprietary, three-phase process that powers our **AI Study Fellow**. This is the engine that builds your permanent, **Personalized Learning Profile (PLP).**</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {threePhaseMandate.map((phase) => (
                    <Card key={phase.title} className="text-center border-0 shadow-lg p-4 flex flex-col">
                        <CardHeader>
                            <phase.icon className="w-10 h-10 text-primary mb-3 mx-auto"/>
                            <CardTitle className="font-headline text-xl">{phase.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground">{phase.description}</p>
                        </CardContent>
                         <CardFooter>
                            <Link href={phase.link} className="w-full">
                                <Button variant="ghost" className="w-full text-primary">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Button>
                            </Link>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </section>

        <Card className="text-center p-8 bg-primary text-primary-foreground">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">This is Not EdTech. This is the Future of Learning.</CardTitle>
                <CardDescription className="mt-4 text-lg text-primary-foreground/80 max-w-3xl mx-auto">
                    The result is a **"Lifetime Learning Engine."** You (or your institution) can load *any* subject, and our ML-driven methodology will provide the **fastest, most efficient, and most supportive** path to mastery.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                <div className="p-4 bg-primary-foreground/10 rounded-lg">
                    <h4 className="font-semibold">For Students:</h4>
                    <p className="text-sm text-primary-foreground/80">A 3X accelerated, guaranteed pass.</p>
                </div>
                <div className="p-4 bg-primary-foreground/10 rounded-lg">
                    <h4 className="font-semibold">For Parents:</h4>
                    <p className="text-sm text-primary-foreground/80">A bias-free, $1,000/mo tutor replacement.</p>
                </div>
                <div className="p-4 bg-primary-foreground/10 rounded-lg">
                    <h4 className="font-semibold">For Institutions:</h4>
                    <p className="text-sm text-primary-foreground/80">An auditable, empirical pipeline to solve your 80% talent churn and S$150k claim risk.</p>
                </div>
            </CardContent>
            <CardFooter className="flex-col sm:flex-row justify-center gap-4 mt-6">
                <Link href="/partner" passHref>
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto">Partner With Us</Button>
                </Link>
                <Link href="/cfmas" passHref>
                    <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-primary-foreground/50 hover:bg-primary-foreground/10">Prove It: Start the Challenge</Button>
                </Link>
            </CardFooter>
        </Card>

      </div>
    </main>
  );
}
