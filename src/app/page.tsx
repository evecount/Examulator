
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Briefcase, Users, BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

const audienceFunnel = [
    {
        icon: GraduationCap,
        title: "For the CFMAS Student",
        description: "Our '27-Day Challenge' proves our ML engine works. We offer a 3X accelerated, guaranteed pass for the high-stakes CFMAS exams.",
        link: "/cfmas-hub",
        cta: "Start the 27-Day Challenge"
    },
    {
        icon: Users,
        title: "For Parents",
        description: "Move beyond the 'learning styles' myth. We provide a Bias-Free AI Study Fellow that builds an empirical, custom learning engine for your child.",
        link: "/for-parents",
        cta: "Explore the Pilot Program"
    },
     {
        icon: Briefcase,
        title: "For Institutions",
        description: "We're an ML architecture firm. We solve your 80% talent churn and S$150k claim risk by building an auditable, empirical pipeline for human learning.",
        link: "/partner",
        cta: "Discuss a Pilot Program"
    }
];

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
        <section className="text-center my-16">
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                An Education System That Learns While You Learn.
            </h1>
            <p className="text-muted-foreground mt-4 text-lg max-w-2xl mx-auto">This is not EdTech. This is a system designed to model and optimize your unique path to mastery—for any subject.</p>
        </section>

        <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold">Choose Your Path:</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto my-16">
            {audienceFunnel.map((card, index) => (
                <Card key={index} className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white shadow-2xl w-full rounded-2xl flex flex-col">
                     <CardHeader className="items-center text-center">
                        <card.icon className="h-10 w-10 text-yellow-300 mb-2"/>
                        <CardTitle className="font-headline text-2xl font-bold">{card.title}</CardTitle>
                        <CardDescription className="text-purple-200 text-base max-w-md mx-auto">{card.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center pb-8 mt-auto">
                        <Link href={card.link}>
                            <Button size="lg" variant="secondary" className="text-base">
                                {card.cta} <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            ))}
        </div>
      
       <div className="mt-16 pt-8 border-t text-center text-muted-foreground">
          <h3 className="font-headline text-lg font-semibold text-foreground">Inspired by Nobel-Winning Science</h3>
          <p className="mt-2 max-w-2xl mx-auto text-sm">
             Our methodology is inspired by the work of Nobel laureate Daniel Kahneman on cognitive biases. We built a system that moves beyond guesswork, using AI to create a truly empirical path to learning.
          </p>
          <p className="mt-4">
              <Link href="/methodology" className="text-primary hover:underline font-semibold flex items-center justify-center gap-2">
                  <BrainCircuit className="w-4 h-4" />
                  Discover Our Methodology →
              </Link>
          </p>
      </div>
    </main>
  );
}
