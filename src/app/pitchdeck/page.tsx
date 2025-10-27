
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, BrainCircuit, Target, Zap, Lightbulb, GraduationCap, Mail, Home, BarChart, Users, DollarSign, LineChart, Briefcase, Heart, ShieldCheck, UserCheck } from 'lucide-react';
import Link from 'next/link';

const learningPillars = [
    {
        title: '1. Concept Bottleneck Identification',
        description: "Instead of linear memorization, we actively identify and link concepts that connect chapters and often trip students up. It's metacognitive learning at a higher level.",
        icon: BrainCircuit
    },
    {
        title: '2. Harder-Than-Real Mock Exams',
        description: 'By making practice more demanding than the actual test, the real exam feels easier. This builds true "test fitness" and resilience under pressure.',
        icon: Target
    },
    {
        title: '3. AI-Powered Dynamic Questions',
        description: 'Our Genkit-powered workflow explains not just why an answer is right, but why the distractors are wrong—a process that corrects errors before they become ingrained.',
        icon: Zap
    },
    {
        title: '4. Adaptive Knowledge Gap Training',
        description: 'After a mock exam failure, the system adapts. The user tells the AI their weak chapters, and it generates a targeted quiz to turn those weaknesses into strengths.',
        icon: Lightbulb
    }
];

const valueProposition = [
    {
        title: 'For the Student: Accelerated Mastery',
        description: 'The fastest, most effective path to passing the exam. Better learning means quicker onboarding and faster career progression.',
        icon: GraduationCap
    },
    {
        title: 'For the Manager: A More Competent Team',
        description: 'Identify the best candidates and train them more effectively. Reduce turnover and build a team that is not just certified, but truly competent and ethical.',
        icon: Users
    },
    {
        title: 'For the Institution: The Data Edge',
        description: 'Gain unprecedented behavioral data across the entire lifecycle of an FA representative, from their first study session to their performance in simulated client meetings. This provides a unique, unrepeatable dataset for talent identification and risk management.',
        icon: BarChart
    }
];

export default function PitchDeckPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50">
      <header className="text-center mb-12 md:mb-16">
         <div className="mb-8 flex justify-center">
            <Link href="/" passHref>
                <Button variant="outline">
                    <Home className="h-5 w-5 mr-2" />
                    Return to Main Hub
                </Button>
            </Link>
         </div>
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
          The EXAMULATOR: For Institutions
        </h1>
        <p className="text-primary mt-4 text-lg md:text-xl max-w-3xl mx-auto">
            More than a study tool—it's a high-fidelity sandbox for identifying, training, and retaining top-tier financial advisory talent.
        </p>
      </header>

      <div className="max-w-5xl mx-auto">
        
        <Card className="mb-12 bg-background border-primary/20">
            <CardHeader>
                <CardTitle className="font-headline text-3xl flex items-center">
                    <Briefcase className="mr-3 h-8 w-8 text-blue-500"/>
                    The Business Problem: High-Stakes Hiring
                </CardTitle>
                <CardDescription className="pt-2 text-base">
                    Hiring financial advisers is a bet. Agencies spend thousands on recruitment and licensing, only for a significant percentage of candidates to fail their mandatory exams. This results in wasted resources, delayed revenue, and high turnover. More importantly, it fails to identify the candidates who possess the ethical judgment and competence to succeed in the long run.
                </CardDescription>
            </CardHeader>
        </Card>

        <div className="text-center mb-12">
             <h2 className="font-headline text-3xl font-bold">A Virtuous Cycle of Value</h2>
             <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">Our system creates a powerful feedback loop where every stakeholder wins. Better learning for the individual creates better data for the institution, which in turn helps build a more competent and ethical industry.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {valueProposition.map((point) => (
                <div key={point.title} className="p-4 text-center">
                    <point.icon className="w-12 h-12 text-primary mb-4 mx-auto"/>
                    <h3 className="font-headline text-xl font-semibold mb-2">{point.title}</h3>
                    <p className="text-sm text-muted-foreground">{point.description}</p>
                </div>
            ))}
        </div>

        <Card className="mb-12 bg-background border-amber-500/20">
            <CardHeader>
                <CardTitle className="font-headline text-3xl flex items-center">
                    <ShieldCheck className="mr-3 h-8 w-8 text-amber-500"/>
                    The Data Edge: A Behavioral Sandbox
                </CardTitle>
                <CardDescription className="pt-2 text-base">
                   The ultimate value lies in simulation. We provide unbridled access to how a new recruit *actually* studies and performs in simulated fact-finding sessions—all without touching sensitive client information. Our dataset models the **adviser's behavior**, not the client's. This is an invaluable tool for accountability, identifying high-potential candidates, and managing risk. It is a tool for adviser development, not an offloading mechanism that contravenes the responsibilities of an FA representative.
                </CardDescription>
            </CardHeader>
        </Card>

        <div className="text-center mb-12">
             <h2 className="font-headline text-3xl font-bold">The Underlying Pedagogy: Our Process</h2>
             <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">Our system's effectiveness is rooted in a four-pillar methodology inspired by the Nobel Prize-winning work of behavioral economists like Daniel Kahneman, driving mastery and revealing the patterns that predict success.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {learningPillars.map((pillar) => (
                <div key={pillar.title} className="p-4">
                    <pillar.icon className="w-8 h-8 text-primary mb-3"/>
                    <h3 className="font-headline text-xl font-semibold mb-2">{pillar.title}</h3>
                    <p className="text-muted-foreground">{pillar.description}</p>
                </div>
            ))}
        </div>

        <Card className="text-center p-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Partner With Us</CardTitle>
                <CardDescription className="mt-2 text-blue-200 max-w-2xl mx-auto">
                    Gain an unfair advantage in the war for talent. Let us build a custom data sandbox for your agency to identify, train, and retain the next generation of elite advisers.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/whitepaper" passHref>
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                        <BookOpen className="mr-2 h-4 w-4" />
                        Read the Manifesto
                    </Button>
                </Link>
                <Link href="https://www.linkedin.com/company/examulator/" passHref target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-white text-white hover:bg-white hover:text-blue-700">
                        <Mail className="mr-2 h-4 w-4" />
                        Contact Us for a Demo
                    </Button>
                </Link>
            </CardContent>
        </Card>

      </div>
    </main>
  );
}
