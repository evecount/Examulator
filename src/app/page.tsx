
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Briefcase, Users, BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const audienceFunnel = [
    {
        icon: GraduationCap,
        title: "For the CFMAS Student",
        description: "Our '27-Day Challenge' proves our ML engine works. We offer a 3X accelerated, guaranteed pass for the high-stakes CFMAS exams.",
        link: "/cfmas-hub",
        cta: "Start the 27-Day Challenge",
        imageUrl: "https://picsum.photos/seed/101/800/600",
        imageHint: "student studying",
    },
    {
        icon: Users,
        title: "For Parents",
        description: "Move beyond the 'learning styles' myth. We provide a Bias-Free AI Study Fellow that builds an empirical, custom learning engine for your child.",
        link: "/for-parents",
        cta: "Explore the Pilot Program",
        imageUrl: "https://picsum.photos/seed/102/800/600",
        imageHint: "parent child homework",
    },
     {
        icon: Briefcase,
        title: "For Institutions",
        description: "We're an ML architecture firm. We solve your 80% talent churn and S$150k claim risk by building an auditable, empirical pipeline for human learning.",
        link: "/partner",
        cta: "Discuss a Pilot Program",
        imageUrl: "https://picsum.photos/seed/103/800/600",
        imageHint: "business meeting",
    }
];

export default function Home() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'homepage-hero');

  return (
    <main className="bg-background">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center text-white text-center px-4">
            <div className="absolute inset-0 bg-black/50 z-10" />
            {heroImage && (
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    style={{ objectFit: 'cover' }}
                    priority
                    data-ai-hint={heroImage.imageHint}
                />
            )}
            <div className="relative z-20 max-w-4xl">
                 <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight shadow-lg">
                    An Education System That Learns While You Learn.
                </h1>
                <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto shadow-md">
                    This is not EdTech. This is a system designed to model and optimize your unique path to mastery—for any subject.
                </p>
            </div>
        </section>

        {/* Grey Band Section */}
        <section className="bg-card py-16 text-center px-4">
            <div className="container mx-auto">
                 <h2 className="font-headline text-3xl font-bold text-foreground">Choose Your Path:</h2>
            </div>
        </section>

        {/* Alternating Content Section */}
        <section className="py-20 px-4">
            <div className="container mx-auto space-y-20">
                {audienceFunnel.map((card, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className={`relative w-full h-80 rounded-lg overflow-hidden shadow-2xl ${index % 2 !== 0 ? 'md:order-last' : ''}`}>
                            <Image
                                src={card.imageUrl}
                                alt={card.title}
                                fill
                                style={{objectFit: 'cover'}}
                                data-ai-hint={card.imageHint}
                            />
                        </div>
                        <div className={`text-left ${index % 2 !== 0 ? 'md:order-first' : ''}`}>
                            <Card className="bg-card border-none shadow-none">
                                <CardHeader>
                                    <card.icon className="h-10 w-10 text-primary mb-4" />
                                    <CardTitle className="font-headline text-3xl font-bold text-foreground">{card.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-lg text-muted-foreground mb-6">{card.description}</CardDescription>
                                     <Link href={card.link} passHref>
                                        <Button size="lg" variant="secondary" className="text-base group hover:bg-secondary/80">
                                            {card.cta} <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                ))}
            </div>
        </section>
      
       <div className="py-16 border-t border-border text-center text-muted-foreground">
          <div className="container mx-auto">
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
      </div>
    </main>
  );
}
