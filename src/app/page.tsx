
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Briefcase, Users, BrainCircuit, Zap, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import type { EmblaCarouselType } from 'embla-carousel-react';


const audienceFunnel = [
    {
        icon: GraduationCap,
        title: "For the CFMAS Student",
        description: "Our '27-Day Challenge' proves our ML engine works. We offer a 3X accelerated, guaranteed pass for the high-stakes CFMAS exams.",
        link: "/cfmas",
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

const heroSlides = [
    {
        title: "An Education System That Learns While You Learn.",
        description: "This is not EdTech. This is a system designed to model and optimize your unique path to mastery—for any subject.",
        cta: null,
        href: null,
    },
    {
        title: "Inspired by Nobel-Winning Science",
        description: "Our methodology is inspired by the work of Nobel laureate Daniel Kahneman on cognitive biases. We built a system that moves beyond guesswork, using AI to create a truly empirical path to learning.",
        cta: "Discover Our Methodology",
        href: "/methodology",
    },
    {
        title: "An Empirical Learning Engine",
        description: "This is not another test bank. This is a system that learns how you learn. We passed 4 financial exams in 27 days using this exact method.",
        cta: "Take the 27-Day Challenge",
        href: "/cfmas",
    }
];

const rotatingBenefits = [
    'AI-Powered Dynamic Questions',
    'Adaptive Knowledge Gap Training',
    'Concept Bottleneck Identification',
    'Harder-Than-Real Mock Exams',
    'Empirical, Bias-Free Learning',
];

export default function Home() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'homepage-hero');
    const methodImage = PlaceHolderImages.find(img => img.id === 'method-image');
    const aiImage = PlaceHolderImages.find(img => img.id === 'ai-image');

    const heroPlugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: true })
    );

    const [currentBenefitIndex, setCurrentBenefitIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBenefitIndex(prevIndex => (prevIndex + 1) % rotatingBenefits.length);
        }, 3000); // Change text every 3 seconds
        return () => clearInterval(interval);
    }, []);


  return (
    <main className="bg-background">
        {/* Hero Section */}
        <section className="relative w-full text-white">
             {heroImage && (
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    style={{ objectFit: 'cover' }}
                    priority
                    data-ai-hint={heroImage.imageHint}
                    className="z-0"
                />
            )}
            <div className="absolute inset-0 bg-black/60 z-10" />

            <div className="relative z-20 container mx-auto px-4 min-h-[50vh] flex items-center justify-center">
                 <Carousel 
                    plugins={[heroPlugin.current]}
                    className="w-full max-w-4xl"
                    onMouseEnter={heroPlugin.current.stop}
                    onMouseLeave={heroPlugin.current.reset}
                >
                    <CarouselContent>
                        {heroSlides.map((slide, index) => (
                            <CarouselItem key={index}>
                                <div className="text-center p-4">
                                     <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-3xl mx-auto">{slide.title}</h1>
                                     <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">{slide.description}</p>
                                     {slide.cta && slide.href && (
                                        <Link href={slide.href} className="mt-6 inline-block text-accent font-semibold group text-lg">
                                            {slide.cta} <ArrowRight className="inline-block ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                        </Link>
                                     )}
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 hidden md:inline-flex bg-white/20 text-white border-white/30 hover:bg-white/30" />
                    <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 hidden md:inline-flex bg-white/20 text-white border-white/30 hover:bg-white/30"/>
                </Carousel>
            </div>
        </section>

        {/* Rotating Benefits Section */}
         <section className="bg-primary text-primary-foreground py-6">
            <div className="container mx-auto text-center h-8 flex items-center justify-center">
                 <div className="relative h-full w-full max-w-4xl">
                     {rotatingBenefits.map((benefit, index) => (
                        <div
                            key={index}
                            className={`absolute w-full transition-opacity duration-1000 ease-in-out ${
                            index === currentBenefitIndex ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            <div className="flex items-center justify-center gap-2 text-center p-1">
                                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                                <span className="font-semibold truncate">{benefit}</span>
                            </div>
                        </div>
                    ))}
                 </div>
            </div>
        </section>

        {/* Audience Funnel Section */}
        <section className="bg-background py-16">
            <div className="container mx-auto text-center">
                 <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Choose Your Path</h2>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-7xl mx-auto">
                    {audienceFunnel.map((card, index) => (
                        <Card key={index} className="bg-secondary text-card-foreground text-left flex flex-col transition-colors duration-300 hover:bg-primary hover:text-primary-foreground group border-border hover:border-primary/50 hover:shadow-xl">
                            <CardHeader>
                                <card.icon className="h-10 w-10 text-primary group-hover:text-accent mb-4" />
                                <CardTitle className="font-headline text-2xl font-bold tracking-tight">{card.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription className="text-base text-muted-foreground group-hover:text-primary-foreground/80">{card.description}</CardDescription>
                            </CardContent>
                             <CardContent>
                                <Link href={card.link} passHref>
                                    <Button size="lg" variant="outline" className="w-full justify-start items-center text-left group-hover:bg-accent group-hover:text-accent-foreground bg-background border-input hover:bg-accent">
                                        <span className="flex-1 truncate">{card.cta}</span>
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
        <section className="py-16">
            <div className="container mx-auto space-y-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {methodImage && (
                        <div className={`relative w-full h-80 overflow-hidden shadow-2xl`}>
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
                                    <Button size="lg" variant="secondary" className="text-base group hover:bg-accent hover:text-accent-foreground">
                                        Discover the Four Pillars <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                     <div className={`relative w-full h-80 overflow-hidden shadow-2xl md:order-last`}>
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
                                    <Button size="lg" variant="secondary" className="text-base group hover:bg-accent hover:text-accent-foreground">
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
