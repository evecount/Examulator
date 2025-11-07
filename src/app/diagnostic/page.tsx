
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, User, Zap, Home } from 'lucide-react';
import Link from 'next/link';

const diagnosticOptions = [
    {
        icon: Zap,
        title: "10-Minute AI Diagnostic",
        description: "The first step in our Adaptive Knowledge Gap Training. This automated assessment identifies your learning biases to build your personalized success path.",
        cta: "Start 10-Min Diagnostic",
        href: "/diagnostic/assessment",
        variant: 'default'
    },
    {
        icon: Clock,
        title: "30-Minute Deep Assessment",
        description: "A more comprehensive evaluation covering a wider range of conceptual bottlenecks and problem-solving patterns. (Coming Soon)",
        cta: "Coming Soon",
        href: "#",
        variant: 'secondary'
    },
    {
        icon: User,
        title: "Bespoke AI Tutor Consultation",
        description: "For parents seeking to build a custom AI-powered learning system for their child, tailored to any subject or curriculum.",
        cta: "Learn More for Parents",
        href: "/for-parents",
        variant: 'outline'
    }
]

export default function DiagnosticHubPage() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12">
            <header className="text-center mb-12 md:mb-16">
                 <div className="mb-8">
                    <Link href="/" passHref>
                        <Button variant="outline">
                            <Home className="mr-2 h-4 w-4" />
                            Return to Hub
                        </Button>
                    </Link>
                </div>
                <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
                  Diagnostic Hub
                </h1>
                <p className="text-primary mt-4 text-lg md:text-xl max-w-3xl mx-auto">
                    Choose an assessment to begin your journey towards personalized mastery.
                </p>
            </header>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {diagnosticOptions.map((option) => (
                    <Card key={option.title} className="flex flex-col">
                        <CardHeader className="text-center">
                            <option.icon className="mx-auto h-10 w-10 text-primary mb-4" />
                            <CardTitle className="font-headline text-xl">{option.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <CardDescription>{option.description}</CardDescription>
                        </CardContent>
                        <CardContent>
                            <Link href={option.href} passHref>
                                <Button className="w-full" variant={option.variant as any} disabled={option.href === '#'}>
                                    {option.cta} 
                                    {option.href !== '#' && <ArrowRight className="ml-2 h-4 w-4" />}
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>
    );
}
