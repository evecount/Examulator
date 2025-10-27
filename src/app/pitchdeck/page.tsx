
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, BrainCircuit, Target, Zap, Lightbulb, GraduationCap, Mail, Home, BarChart, Users, DollarSign, LineChart, Briefcase, Heart, ShieldCheck, UserCheck } from 'lucide-react';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";

const slides = [
    {
        type: 'intro',
        title: 'The EXAMULATOR: For Institutions',
        description: 'More than a study tool—it\'s a high-fidelity sandbox for identifying, training, and retaining top-tier financial advisory talent.',
        icon: Home
    },
    {
        type: 'problem',
        title: 'The Business Problem: High-Stakes Hiring',
        description: 'Hiring financial advisers is a bet. Agencies spend thousands on recruitment and licensing, only for a significant percentage of candidates to fail their mandatory exams. This results in wasted resources, delayed revenue, and high turnover. More importantly, it fails to identify the candidates who possess the ethical judgment and competence to succeed in the long run.',
        icon: Briefcase
    },
    {
        type: 'value_cycle',
        title: 'A Virtuous Cycle of Value',
        description: 'Our system creates a powerful feedback loop where every stakeholder wins. Better learning for the individual creates better data for the institution, which in turn helps build a more competent and ethical industry.',
        points: [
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
                description: 'Gain unprecedented behavioral data across the entire lifecycle of an FA representative, from their first study session to their performance in simulated client meetings.',
                icon: BarChart
            }
        ]
    },
    {
        type: 'data_edge',
        title: 'The Data Edge: A Behavioral Sandbox',
        description: 'The ultimate value lies in simulation. We provide unbridled access to how a new recruit *actually* studies and performs in simulated fact-finding sessions—all without touching sensitive client information. Our dataset models the **adviser\'s behavior**, not the client\'s. This is an invaluable tool for accountability, identifying high-potential candidates, and managing risk. It is a tool for adviser development, not an offloading mechanism that contravenes the responsibilities of an FA representative.',
        icon: ShieldCheck
    },
    {
        type: 'pedagogy_intro',
        title: 'The Underlying Pedagogy: Our Process',
        description: 'Our system\'s effectiveness is rooted in a four-pillar methodology inspired by the Nobel Prize-winning work of behavioral economists like Daniel Kahneman, driving mastery and revealing the patterns that predict success.',
        icon: BrainCircuit,
    },
    {
        type: 'pedagogy_pillars',
        title: 'The Four Pillars',
        points: [
            {
                title: '1. Concept Bottleneck Identification',
                description: "Instead of linear memorization, we actively identify and link concepts that connect chapters and often trip students up.",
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
        ]
    },
     {
        type: 'cta',
        title: 'Partner With Us',
        description: 'Gain an unfair advantage in the war for talent. Let us build a custom data sandbox for your agency to identify, train, and retain the next generation of elite advisers.',
        icon: Home
    },
]


export default function PitchDeckPage() {
    const plugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: true })
    )

  return (
    <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50 flex flex-col items-center justify-center min-h-screen">
       <Carousel
        plugins={[plugin.current]}
        className="w-full max-w-4xl"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
       >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="min-h-[550px] flex flex-col justify-center shadow-lg">
                  <CardHeader className="text-center">
                    <slide.icon className="w-12 h-12 text-primary mb-4 mx-auto" />
                    <CardTitle className="font-headline text-3xl md:text-4xl">{slide.title}</CardTitle>
                    <CardDescription className="text-lg mt-2 max-w-3xl mx-auto">{slide.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {slide.type === 'value_cycle' && 'points' in slide && (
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
                    {slide.type === 'pedagogy_pillars' && 'points' in slide && (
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
                                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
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
