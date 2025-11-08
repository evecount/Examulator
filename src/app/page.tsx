
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Briefcase, Users, BrainCircuit, Zap } from 'lucide-react';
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
    },
    {
        icon: Users,
        title: "For Parents",
        description: "Move beyond the 'learning styles' myth. We provide a Bias-Free AI Study Fellow that builds an empirical, custom learning engine for your child.",
        link: "/for-parents",
        cta: "Explore the Pilot Program",
    },
     {
        icon: Briefcase,
        title: "For Institutions",
        description: "We're an ML architecture firm. We solve your 80% talent churn and S$150k claim risk by building an auditable, empirical pipeline for human learning.",
        link: "/partner",
        cta: "Discuss a Pilot Program",
    }
];

export default function Home() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'homepage-hero');
    const methodImage = PlaceHolderImages.find(img => img.id === 'method-image');
    const aiImage = PlaceHolderImages.find(img => img.id === 'ai-image');

  return (
    <main className="bg-background">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] w-full flex items-center justify-center text-white text-center">
            <div className="absolute inset-0 bg-black/60 z-10" />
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
            <div className="relative z-20 container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                 <div className="text-left">
                    <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight leading-tight shadow-lg">
                        An Education System That Learns While You Learn.
                    </h1>
                    <p className="mt-6 text-lg md:text-xl max-w-2xl shadow-md text-gray-200">
                        This is not EdTech. This is a system designed to model and optimize your unique path to mastery—for any subject.
                    </p>
                </div>
                <div className="flex flex-col gap-4">
                    <Card className="bg-black/20 backdrop-blur-sm border-white/20 text-white text-left">
                        <CardHeader>
                            <CardTitle className="font-headline text-lg tracking-tight">An Empirical Learning Engine</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-300">
                                This is not another test bank. This is a system that learns how you learn. We passed 4 financial exams in 27 days using this exact method.
                            </p>
                             <Link href="/cfmas-hub" passHref>
                                <Button variant="secondary" className="mt-4 bg-secondary/80 text-secondary-foreground hover:bg-accent hover:text-accent-foreground font-semibold group">
                                    Take the 27-Day Challenge <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                     <Card className="bg-black/20 backdrop-blur-sm border-white/20 text-white text-left">
                        <CardHeader>
                            <CardTitle className="font-headline text-lg tracking-tight">Inspired by Nobel-Winning Science</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-300">
                                Our methodology is inspired by the work of Nobel laureate Daniel Kahneman on cognitive biases. We built a system that moves beyond guesswork, using AI to create a truly empirical path to learning.
                            </p>
                            <Link href="/methodology" passHref>
                                <Button variant="secondary" className="mt-4 bg-secondary/80 text-secondary-foreground hover:bg-accent hover:text-accent-foreground font-semibold group">
                                    Discover Our Methodology <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        {/* Grey Band Section */}
        <section className="bg-primary text-primary-foreground py-20">
            <div className="container mx-auto text-center">
                 <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Choose Your Path</h2>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-7xl mx-auto">
                    {audienceFunnel.map((card, index) => (
                        <Card key={index} className="bg-secondary text-secondary-foreground text-left flex flex-col transition-colors duration-300 hover:bg-card hover:text-card-foreground group">
                            <CardHeader>
                                <card.icon className="h-10 w-10 text-primary group-hover:text-accent mb-4" />
                                <CardTitle className="font-headline text-2xl font-bold tracking-tight">{card.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription className="text-base text-muted-foreground group-hover:text-card-foreground/80">{card.description}</CardDescription>
                            </CardContent>
                             <CardContent>
                                <Link href={card.link} passHref>
                                    <Button size="lg" variant="ghost" className="w-full text-base justify-start items-center bg-black/10 group-hover:bg-accent group-hover:text-accent-foreground">
                                        <span className="flex-1 text-left truncate">{card.cta}</span>
                                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 flex-shrink-0" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        {/* Alternating Content Section */}
        <section className="py-20">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {methodImage && (
                        <div className={`relative w-full h-96 overflow-hidden shadow-2xl`}>
                            <Image
                                src={methodImage.imageUrl}
                                alt={methodImage.description}
                                fill
                                style={{objectFit: 'cover'}}
                                data-ai-hint={methodImage.imageHint}
                            />
                        </div>
                    )}
                    <div className={`text-left`}>
                        <Card className="bg-transparent border-none shadow-none p-0">
                            <CardHeader className="p-0">
                                <BrainCircuit className="h-10 w-10 text-primary mb-4" />
                                <CardTitle className="font-headline text-3xl font-bold tracking-tight text-foreground">The EXAMULATOR Method</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <CardDescription className="text-lg text-muted-foreground mt-4 mb-6">Our system is built on a simple premise: true learning comes from actively testing your knowledge, not passively memorizing it. We create a dynamic feedback loop where learning, application, and assessment are a single, unified process.</CardDescription>
                                 <Link href="/methodology" passHref>
                                    <Button size="lg" variant="secondary" className="text-base group">
                                        Discover the Four Pillars <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-20">
                     <div className={`relative w-full h-96 overflow-hidden shadow-2xl md:order-last`}>
                        {aiImage && (
                            <Image
                                src={aiImage.imageUrl}
                                alt={aiImage.description}
                                fill
                                style={{objectFit: 'cover'}}
                                data-ai-hint={aiImage.imageHint}
                            />
                        )}
                    </div>
                    <div className={`text-left md:order-first`}>
                        <Card className="bg-transparent border-none shadow-none p-0">
                            <CardHeader className="p-0">
                                <Zap className="h-10 w-10 text-primary mb-4" />
                                <CardTitle className="font-headline text-3xl font-bold tracking-tight text-foreground">What The AI Can Do</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <CardDescription className="text-lg text-muted-foreground mt-4 mb-6">Our generative AI is more than a question bank. It's a personalized tutor that understands why you get things wrong and creates new, unique questions on the fly to target your specific knowledge gaps. It's adaptive learning, supercharged.</CardDescription>
                                 <Link href="/custom-exam" passHref>
                                    <Button size="lg" variant="secondary" className="text-base group">
                                        Build a Custom Exam <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </div>

            </div>
        </section>
      
       <div className="py-16 border-t border-border text-center text-muted-foreground">
          <div className="container mx-auto">
            <h3 className="font-headline text-lg font-semibold text-foreground tracking-tight">An Empirical Learning Engine</h3>
            <p className="mt-2 max-w-2xl mx-auto text-sm">
                This is not another test bank. This is a system that learns how you learn. We passed 4 financial exams in 27 days using this exact method.
            </p>
             <Link href="/methodology" passHref>
                <Button variant="secondary" className="mt-4 hover:bg-accent hover:text-accent-foreground font-semibold group">
                    Discover Our Methodology <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
            </Link>
          </div>
      </div>
    </main>
  );
}
