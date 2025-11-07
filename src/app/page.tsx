
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BrainCircuit, ShieldCheck, Zap, MonitorPlay, GraduationCap, Briefcase, Users } from 'lucide-react';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import React from 'react';

const valueProps = [
    {
        icon: ShieldCheck,
        title: "Zero-Bias Study Fellow",
        description: "Our AI gives you an objective chance at success every time, free from the bias or lowered expectations of human systems. Your progress is based purely on cognitive need."
    },
    {
        icon: Zap,
        title: "Accelerated Learning Scaffolding",
        description: "The system monitors for fatigue and confusion, using Behavioral Scaffolding to intervene before you quit. It helps you return to skipped topics and ensures you finish the exam path."
    },
    {
        icon: MonitorPlay,
        title: "True Digital Exam Simulation",
        description: "Prepare for the computer-based test environment. Our AI is trained on actual testing body styles, providing questions that are accurate—or even harder—than the CFMAS exam."
    }
]

const heroSlides = [
    {
        icon: GraduationCap,
        title: "For the Individual",
        description: "A personal AI study fellow that adapts to your unique learning style, pinpoints your weaknesses, and builds a customized path to mastery.",
        link: "/learn",
        cta: "Discover Your Learning Style"
    },
    {
        icon: Users,
        title: "For Parents",
        description: "Empower your child with a learning system that goes beyond memorization, building true confidence and understanding in any subject.",
        link: "/for-parents",
        cta: "Learn About Custom Solutions"
    },
     {
        icon: Briefcase,
        title: "For Institutions",
        description: "A high-fidelity sandbox for identifying, training, and retaining top-tier talent while mitigating regulatory risk.",
        link: "/pitchdeck",
        cta: "View the Pitch Deck"
    }
]

export default function Home() {
    const plugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: true })
    )

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
        <section className="text-center my-16">
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                A Machine Learning Pipeline for Human Learning.
            </h1>
            <p className="text-muted-foreground mt-4 text-lg max-w-2xl mx-auto">This is not Edutech. This is a system that learns how people learn, designed to model and optimize the path to mastery for any subject.</p>
        </section>

        <Carousel
            plugins={[plugin.current]}
            className="w-full max-w-4xl mx-auto"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
        >
            <CarouselContent>
                {heroSlides.map((slide, index) => (
                <CarouselItem key={index}>
                    <div className="p-1">
                        <Card className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white shadow-2xl w-full rounded-2xl">
                             <CardHeader className="items-center text-center">
                                <slide.icon className="h-10 w-10 text-yellow-300 mb-2"/>
                                <CardTitle className="font-headline text-3xl font-bold">{slide.title}</CardTitle>
                                <CardDescription className="text-purple-200 text-base max-w-md mx-auto">{slide.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="text-center pb-8">
                                <Link href={slide.link}>
                                    <Button size="lg" variant="secondary" className="text-base">
                                        {slide.cta} <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 mt-24">
             <h2 className="font-headline text-3xl font-bold">Why The Examulator Works: Your Bespoke ML Engine</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {valueProps.map((prop) => (
                <div key={prop.title} className="text-center p-4">
                    <prop.icon className="mx-auto h-10 w-10 text-primary mb-3" />
                    <h3 className="font-headline font-semibold">{prop.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{prop.description}</p>
                </div>
            ))}
        </div>
      </div>
      
      <footer className="mt-16 pt-8 border-t text-center text-muted-foreground">
          <h3 className="font-headline text-lg font-semibold text-foreground">Need a Custom Learning Architecture?</h3>
          <p className="mt-2 max-w-2xl mx-auto text-sm">
             The Examulator is built on a proprietary multi-AI methodology designed by an AI Architect. We deliver solutions that tailor learning to <strong>age, language, and topic</strong> for maximum LTV and results.
          </p>
          <p className="mt-4">
              <Link href="/research" className="text-primary hover:underline font-semibold flex items-center justify-center gap-2">
                  <BrainCircuit className="w-4 h-4" />
                  Discover Our Research & Methodology →
              </Link>
          </p>
      </footer>
    </main>
  );
}
