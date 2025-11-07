
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, BrainCircuit, Target, Zap, Lightbulb, GraduationCap, Mail, Home, BarChart, Users, DollarSign, LineChart, Briefcase, Heart, ShieldCheck, UserCheck, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';


const slides = [
    {
        type: 'intro',
        title: 'The EXAMULATOR: For Institutions',
        description: 'More than a study tool—it\'s a high-fidelity sandbox for identifying, training, and retaining top-tier financial advisory talent.',
        icon: Briefcase
    },
    {
        type: 'problem',
        title: 'The Core Industry Challenge: A Crisis of Bad Advice',
        icon: AlertTriangle,
        points: [
            {
                title: 'Regulatory & Financial Risk',
                description: 'Market Conduct failures are the #1 cause of disputes (38%), leading to an average claim of S$51,599 and a new adjudication limit of S$150,000.'
            },
            {
                title: 'Competency & Turnover',
                description: 'Licensed FAs & Brokers drive the majority of all claims (64%), proving the problem is adviser competence, not the products themselves.'
            }
        ]
    },
     {
        type: 'data_insight',
        title: 'The Data: An Advisory, Not Product, Problem',
        icon: BarChart,
        description: 'The FIDReC report is clear: with Life Insurance at 54% of claims and advisory firms at 64%, the crisis is in the quality of advice, especially for complex products like ILPs where fund selection risk is borne by the client.',
    },
    {
        type: 'data_financial_risk',
        title: 'The Financial Cost of Failure (ROI on Risk)',
        description: 'Our system prevents a direct financial drain by solving the root cause of high-cost disputes, validated by FIDReC Annual Report data.',
        icon: DollarSign,
        points: [
            {
                stat: 'S$51,599',
                label: 'Average cost per loss from a single mis-selling case.'
            },
            {
                stat: 'S$150,000',
                label: 'The new, higher claims adjudication limit, effective July 2024.'
            },
            {
                stat: '77%',
                label: 'The rate at which consumers accept a settlement offer at mediation, confirming a near-certain cost for the institution.'
            },
        ]
    },
     {
        type: 'data_regulatory_risk',
        title: 'The Regulatory & Operational Nightmare (BSC Failure)',
        description: 'Market Conduct failures are the largest source of disputes, directly challenging the Balanced Scorecard (BSC) mandate and creating massive operational drag.',
        icon: BarChart,
        table: {
            headers: ['KPI Failure', 'Quantified Risk (FIDReC)', 'EXAMULATOR Solution'],
            rows: [
                { kpi: 'Market Misconduct', risk: '**38% of all claims** are from Market Conduct failures.', solution: 'AI-driven simulations prove adviser competency on suitability, providing an auditable trail for non-sales KPIs.' },
                { kpi: 'Target Vulnerability', risk: '**50% of claimants** are in the vulnerable 51-70 age group.', solution: 'Behavioral analytics flags knowledge gaps that lead to high-risk interactions with vulnerable clients.' },
                { kpi: 'Operational Drag', risk: '**Over 44% of claims** take more than 6 months to resolve.', solution: 'By identifying high-risk candidates early, we reduce the number of future disputes, freeing up compliance resources.' },
            ]
        }
    },
    {
        type: 'data_edge',
        title: 'The Data Edge: A Behavioral Sandbox',
        icon: UserCheck,
        description: 'The ultimate value lies in simulation. We model the adviser\'s behavior—not the client\'s—providing an invaluable tool for accountability and risk management. This is a tool for adviser development, not an offloading mechanism that contravenes the responsibilities of an FA representative.',
    },
    {
        type: 'value_cycle',
        title: 'A Virtuous Cycle of Value',
        description: 'Our system creates a powerful feedback loop. Better learning for the individual creates better data for the institution, which in turn helps build a more competent and ethical industry.',
        icon: ShieldCheck,
        points: [
            {
                title: 'For the Student',
                description: 'The fastest, most effective path to passing mandatory exams, leading to quicker onboarding and career progression.',
                icon: GraduationCap
            },
            {
                title: 'For the Manager',
                description: 'Identify the best candidates and train them effectively. Reduce turnover and build a team that is not just certified, but truly competent.',
                icon: Users
            },
            {
                title: 'For the Institution',
                description: 'Gain unprecedented behavioral data on adviser competency, from study habits to simulated ethical challenges, across the entire career lifecycle.',
                icon: ShieldCheck
            }
        ]
    },
    {
        type: 'pedagogy_pillars',
        title: 'The Four Pillars of Our Pedagogy',
        description: 'Our system\'s effectiveness is rooted in a four-pillar methodology inspired by the Nobel Prize-winning work of behavioral economists like Daniel Kahneman.',
        icon: BrainCircuit,
        points: [
            {
                title: '1. Concept Bottleneck Identification',
                description: "We actively identify and link the most difficult concepts that connect chapters and trip students up.",
                icon: BrainCircuit
            },
            {
                title: '2. Harder-Than-Real Mock Exams',
                description: 'Our practice is more demanding than the actual test, building resilience and making the real exam feel easier.',
                icon: Target
            },
            {
                title: '3. AI-Powered Dynamic Questions',
                description: 'Our system explains not just why an answer is right, but why the distractors are wrong—correcting errors before they become ingrained.',
                icon: Zap
            },
            {
                title: '4. Adaptive Knowledge Gap Training',
                description: 'After a mock exam, the AI adapts, generating targeted quizzes to turn specific weaknesses into strengths.',
                icon: Lightbulb
            }
        ]
    },
     {
        type: 'cta',
        title: 'The Irrefutable Conclusion',
        description: 'We are not selling a new tool; we are selling auditable, quantifiable defense against the industry\'s biggest regulatory expense. Partner with us to gain an unfair advantage in the war for talent.',
        icon: Home
    },
]


export default function PitchDeckPage() {
    const plugin = React.useRef(
        Autoplay({ delay: 8000, stopOnInteraction: true })
    )

  return (
    <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50 flex flex-col items-center justify-center min-h-screen">
       <Carousel
        plugins={[plugin.current]}
        className="w-full max-w-5xl"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
       >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="min-h-[600px] flex flex-col justify-center shadow-lg">
                  <CardHeader className="text-center">
                    {slide.icon && <slide.icon className="w-12 h-12 text-primary mb-4 mx-auto" />}
                    <CardTitle className="font-headline text-3xl md:text-4xl">{slide.title}</CardTitle>
                    {slide.description && <CardDescription className="text-lg mt-2 max-w-3xl mx-auto">{slide.description}</CardDescription>}
                  </CardHeader>
                  <CardContent>
                     {slide.type === 'problem' && 'points' in slide && slide.points && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 text-center">
                            {slide.points.map((point) => (
                                <div key={point.title} className="p-4 bg-secondary/50 rounded-lg">
                                    <h3 className="font-headline text-xl font-semibold text-foreground">{point.title}</h3>
                                    <p className="text-muted-foreground mt-2">{point.description}</p>
                                </div>
                            ))}
                        </div>
                     )}
                     {slide.type === 'data_financial_risk' && 'points' in slide && slide.points && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 text-center">
                            {slide.points.map((point) => (
                                <div key={point.label} className="p-4 bg-primary/10 rounded-lg">
                                    <p className="text-4xl font-bold text-primary font-headline">{point.stat}</p>
                                    <p className="text-sm text-muted-foreground mt-2">{point.label}</p>
                                </div>
                            ))}
                        </div>
                     )}
                     {slide.type === 'data_regulatory_risk' && 'table' in slide && slide.table && (
                        <div className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        {slide.table.headers.map(header => <TableHead key={header}>{header}</TableHead>)}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {slide.table.rows.map(row => (
                                        <TableRow key={row.kpi}>
                                            <TableCell className="font-semibold">{row.kpi}</TableCell>
                                            <TableCell>
                                                <p dangerouslySetInnerHTML={{ __html: (row.risk || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                            </TableCell>
                                            <TableCell className="text-sm text-muted-foreground">{row.solution}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                     )}
                    {slide.type === 'value_cycle' && 'points' in slide && slide.points && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                            {slide.points.map((point) => (
                                <div key={point.title} className="p-4 text-center">
                                    <point.icon className="w-10 h-10 text-primary mb-3 mx-auto"/>
                                    <h3 className="font-headline text-lg font-semibold mb-1">{point.title}</h3>
                                    <p className="text-sm text-muted-foreground">{point.description}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    {slide.type === 'pedagogy_pillars' && 'points' in slide && slide.points && (
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                            {slide.points.map((pillar) => (
                                <div key={pillar.title} className="p-4">
                                    <pillar.icon className="w-7 h-7 text-primary mb-2"/>
                                    <h3 className="font-headline text-lg font-semibold mb-1">{pillar.title}</h3>
                                    <p className="text-muted-foreground text-sm">{pillar.description}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    {slide.type === 'cta' && (
                         <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                            <Link href="/whitepaper" passHref>
                                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                                    <BookOpen className="mr-2 h-4 w-4" />
                                    Read the Manifesto
                                </Button>
                            </Link>
                            <Link href="https://www.linkedin.com/company/examulator/" passHref target="_blank" rel="noopener noreferrer">
                                <Button size="lg" className="w-full sm:w-auto">
                                    <Mail className="mr-2 h-4 w-4" />
                                    Contact Us for a Demo
                                </Button>
                            </Link>
                        </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
       <div className="mt-8">
            <Link href="/" passHref>
                <Button variant="outline">
                    <Home className="mr-2 h-5 w-5" />
                    Return to Main Hub
                </Button>
            </Link>
        </div>
    </main>
  );
}

    