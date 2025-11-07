
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Milestone, DollarSign, Cpu, Search, Target, Zap, FileText, Home } from 'lucide-react';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";

const slides = [
    {
        type: 'intro',
        title: 'The Empirical Learning Pipeline',
        subtitle: "Building the 'Google' for Human Cognition.",
        icon: BrainCircuit,
        points: [
            "The $60B EdTech market is built on a scientific 'neuromyth': the idea of 'learning styles.'",
            "This industry fails to improve outcomes and, in high-stakes markets, creates catastrophic risk.",
            "Why? Because no one has built the empirical pipeline to understand how humans actually learn. That's the company we are building."
        ]
    },
    {
        type: 'solution_holy_grail',
        title: "The Solution: Reverse-Engineering the Human Learning Model",
        icon: Target,
        points: [
            "We are a Data & Architecture company, not an EdTech company.",
            "Our system is built on empirical, behavioral data—tracking fatigue, error patterns, and cognitive biases in real-time, not on flawed self-reported surveys.",
            "Our proprietary '3-Phase ML Mandate' effectively 'programs a neural network in a human, backwards,' discovering each user's unique, optimal learning path."
        ]
    },
    {
        type: 'architecture',
        title: 'The Product: A Subject-Agnostic Utility Layer',
        icon: Cpu,
        description: "Our core IP is a scalable ML engine. The Personalized Learning Profile (PLP) is the user's key asset, creating a 'Client for Life' and forming the foundation of our proprietary Data Moat.",
        diagram: true
    },
    {
        type: 'origin',
        title: "The Origin: An Outsider's Advantage",
        icon: Zap,
        points: [
            "As the founder, I was an outlier—the kid who aced tests without conventional studying.",
            "While switching careers into Quantum AI and Finance simultaneously, I had to rediscover my own high-speed learning 'tricks' to survive.",
            "The result? I passed 4 complex financial exams in just 27 days."
        ]
    },
    {
        type: 'aha_moment',
        title: 'The "Aha" Moment: I Didn\'t Know I Was Supposed to Fail',
        icon: Search,
        description: "I only discovered later that the industry expects failure, with 80% churn rates and candidates taking the same exam up to 9 times. I realized the problem wasn't the people; it was the terrible, outdated tools. So, during those 27 days, I coded the solution.",
        image_cite: "image_8fbf6e.jpg"
    },
    {
        type: 'pipeline_solution',
        title: 'The Empirical Pipeline: My "Trick" Is The Engine',
        icon: Cpu,
        points: [
            "This app is my 27-day method, codified. It is our '3-Phase Mandate' to reverse-engineer the human learning model.",
            "Track A (The App): The CFMAS app is our capital-efficient proof-of-concept, making data acquisition profitable from day one.",
            "Track B (The Pipeline): We are simultaneously pitching our ML engine to a pre-vetted list of 80+ SCI Donors, offering a pilot program to solve their recruitment bottleneck."
        ]
    },
    {
        type: 'vision',
        title: 'The Vision: The Market is Not EdTech. The Market is Data.',
        icon: BrainCircuit,
        description: "EdTech is just our first, most profitable data source. The proprietary dataset we're building—a map of how humans learn, think, and communicate—has massive applications in Enterprise, Defense, Healthcare, and Foundational AI model development.",
    },
    {
        type: 'business_model',
        title: 'The Business Model: Utility & Data',
        icon: DollarSign,
        points: [
            {
                title: "SaaS (The Utility)",
                description: "The 'Pay-When-You-Need' Lifetime Engine. Users (B2C and B2B) subscribe to access our ML engine and their 'Personalized Learning Profile' for life."
            },
            {
                title: "DaaS (The Data)",
                description: "We will license our anonymized, high-fidelity dataset on learning interventions to institutional partners, researchers, and AI labs."
            }
        ]
    },
    {
        type: 'milestones',
        title: 'The Milestones: Our 18-Month Path to Building the Pipeline',
        icon: Milestone,
        timeline: [
            { "time": "Next 3 Months", "action": "Launch CFMAS app, secure first 5 B2B pilots, and validate the 3X acceleration claim." },
            { "time": "Next 12 Months", "action": "Convert pilots to paying contracts and launch our 'Track C' (International School) program to enrich our dataset." },
            { "time": "Next 18 Months", "action": "Begin licensing our anonymized dataset and raise our Series A to scale the ML architecture globally." }
        ]
    },
    {
        type: 'ask',
        title: 'The Ask: We Are Seeking Partners to Build the Empirical Pipeline',
        icon: FileText,
        description: "We are seeking pre-seed funding. More than just capital, we are looking for strategic partners with the vision and contacts to help us build this category-defining company. We have the founder, the proven methodology, and a capital-efficient GTM plan. Let's build the empirical future of learning.",
    },
];

export default function PitchDeckPage() {
    const plugin = React.useRef(
        Autoplay({ delay: 12000, stopOnInteraction: true })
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
                <Card className="min-h-[600px] flex flex-col justify-center shadow-lg p-6">
                  <CardHeader className="text-center">
                    {slide.icon && <slide.icon className="w-12 h-12 text-primary mb-4 mx-auto" />}
                    <CardTitle className="font-headline text-3xl md:text-4xl">{slide.title}</CardTitle>
                    { 'subtitle' in slide && slide.subtitle && <CardDescription className="text-lg mt-2 max-w-3xl mx-auto font-semibold text-primary">{slide.subtitle}</CardDescription>}
                    {slide.description && <CardDescription className="text-lg mt-2 max-w-3xl mx-auto">{slide.description}</CardDescription>}
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-center">
                     { (slide.type === 'intro' || slide.type === 'origin' || slide.type === 'pipeline_solution' || slide.type === 'solution_holy_grail') && 'points' in slide && slide.points && (
                        <div className="space-y-4 mt-6 text-center max-w-3xl mx-auto">
                            {slide.points.map((point, i) => (
                                <p key={i} className="text-lg text-muted-foreground">{point}</p>
                            ))}
                        </div>
                     )}
                     {slide.type === 'architecture' && 'diagram' in slide && (
                        <div className="text-center mt-8 p-8 bg-muted rounded-lg">
                           <p className="font-mono text-muted-foreground">[High-Level Diagram of ML Architecture: Ingest -&gt; Process -&gt; Intervene]</p>
                        </div>
                     )}
                     {slide.type === 'aha_moment' && 'image_cite' in slide && (
                         <div className="text-center mt-8 p-8 bg-muted rounded-lg">
                           <p className="font-mono text-muted-foreground">[Visual: "I didn't know it was expected that I failed." overlayed on the "M9 - 7x Fails" screenshot]</p>
                        </div>
                     )}
                    {slide.type === 'business_model' && 'points' in slide && slide.points && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 text-center">
                            {slide.points.map((point) => (
                                <div key={point.title} className="p-4 bg-secondary/50 rounded-lg">
                                    <h3 className="font-headline text-xl font-semibold text-foreground">{point.title}</h3>
                                    <p className="text-muted-foreground mt-2">{point.description}</p>
                                </div>
                            ))}
                        </div>
                     )}
                     {slide.type === 'milestones' && 'timeline' in slide && slide.timeline && (
                        <div className="mt-6 space-y-4">
                           {slide.timeline.map(item => (
                               <div key={item.time} className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
                                   <p className="font-bold font-headline text-primary w-1/4 text-right">{item.time}:</p>
                                   <p className="text-muted-foreground w-3/4">{item.action}</p>
                               </div>
                           ))}
                        </div>
                     )}
                    {slide.type === 'ask' && (
                         <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                            <div className="text-center p-8 border-dashed border-2 border-primary rounded-lg">
                               <p className="font-headline text-3xl font-bold text-primary">Seeking Pre-Seed Funding</p>
                            </div>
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
