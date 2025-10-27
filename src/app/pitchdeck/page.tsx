
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, BrainCircuit, Target, Zap, Lightbulb, GraduationCap, Mail, Home, BarChart, Users, DollarSign, LineChart, Briefcase, Heart, ShieldCheck, UserCheck } from 'lucide-react';
import Link from 'next/link';

const learningPillars = [
    {
        title: '1. Concept Bottleneck Identification',
        description: "Inspired by research into cognitive science, we identify and link the core concepts that cause most learning failures, moving beyond simple memorization.",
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

const investorPoints = [
    {
        title: 'Predictive Analytics for Hiring',
        description: 'Our dataset can predict with high accuracy which candidates will pass their exams on the first attempt, reducing agency recruitment costs and onboarding time.',
        icon: Users
    },
    {
        title: 'Behavioral Insights for Training',
        description: 'Analyze how top-performing candidates study, what concepts they struggle with, and how they correct errors. Use this data to build hyper-effective training modules for your entire agency.',
        icon: BarChart
    },
    {
        title: 'Reduced Regulatory & Compliance Risk',
        description: "A system that rigorously tests and validates knowledge ensures your advisers are not just certified, but truly competent, reducing the risk of mis-selling and compliance breaches. This is a tool for accountability, not a mechanism to offload it.",
        icon: ShieldCheck
    },
    {
        title: 'Adviser-Centric Data, Not Client Data',
        description: "Our dataset is unique because it models the adviser's behavior—their learning patterns, ethical choices, and blind spots. This provides a 360-degree view of their professional DNA without touching sensitive client information.",
        icon: UserCheck
    }
]

export default function PitchDeckPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50">
      <header className="text-center mb-12 md:mb-16">
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
          The EXAMULATOR: For Institutions
        </h1>
        <p className="text-primary mt-4 text-lg md:text-xl max-w-3xl mx-auto">
            More than a study tool—it's a high-fidelity sandbox for identifying and cultivating top-tier financial advisory talent.
        </p>
      </header>

      <div className="max-w-5xl mx-auto">
        
        <Card className="mb-12 bg-background border-primary/20">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center">
                    <Briefcase className="mr-3 h-7 w-7 text-blue-500"/>
                    The Business Problem
                </CardTitle>
                <CardDescription>
                    Hiring financial advisers is a high-stakes bet. Agencies spend thousands on recruitment and training, only for a significant percentage of candidates to fail their mandatory licensing exams. This results in wasted resources, delayed revenue, and high turnover.
                </CardDescription>
            </CardHeader>
        </Card>

        <Card className="mb-12 bg-background border-green-500/20">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center">
                    <GraduationCap className="mr-3 h-7 w-7 text-green-500"/>
                    Our Solution: A Talent Identification Engine
                </CardTitle>
                <CardDescription>
                    The EXAMULATOR is a dynamic learning environment that doubles as a behavioral dataset. By observing how candidates learn, react to failure, and apply concepts under pressure, we build a detailed psychometric and cognitive profile of each user. This data is the real product.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {investorPoints.map((point) => (
                    <div key={point.title} className="p-4 rounded-lg bg-slate-100">
                        <point.icon className="w-10 h-10 text-primary mb-3"/>
                        <h3 className="font-headline text-lg font-semibold mb-2">{point.title}</h3>
                        <p className="text-sm text-muted-foreground">{point.description}</p>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card className="mb-12 bg-background border-amber-500/20">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center">
                    <ShieldCheck className="mr-3 h-7 w-7 text-amber-500"/>
                    The Data Edge: A Behavioral Sandbox
                </CardTitle>
                <CardDescription>
                   The ultimate value lies in simulation. We provide unbridled access to how a new recruit *actually* performs in a simulated fact-finding session. We can analyze their questioning strategy, their grasp of KYC, and their ability to build trust—long before they face a real client. We are constructing an invaluable dataset on adviser competency and human decision-making.
                </CardDescription>
            </CardHeader>
        </Card>

        <div className="text-center mb-12">
             <h2 className="font-headline text-3xl font-bold">The Underlying Pedagogy: Our Process</h2>
             <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">Our system's effectiveness is rooted in a four-pillar methodology inspired by proven learning science, driving mastery and revealing the patterns that predict success.</p>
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
