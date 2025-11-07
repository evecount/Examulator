
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Home, BrainCircuit, Target, Zap } from 'lucide-react';
import Link from 'next/link';

const institutionalPillars = [
    {
        title: 'Solve the 80% Churn Rate',
        description: "The high failure rate in licensing exams leads to massive talent churn. Our 3X accelerated learning model gets your candidates certified faster, increasing retention and reducing recruitment costs.",
        icon: BrainCircuit
    },
    {
        title: 'Mitigate S$150k Claim Risk',
        description: "FIDReC data shows that bad advice is a significant financial risk. Our system provides an auditable, empirical record of adviser competency, moving beyond simple certification to prove true understanding.",
        icon: Target
    },
    {
        title: 'Build a Bias-Free Talent Pipeline',
        description: "Our AI-driven assessment is purely data-driven, evaluating candidates on their cognitive abilities and learning velocity, not on their background. This allows you to identify and nurture top-tier talent that traditional methods might overlook.",
        icon: Zap
    },
]

export default function PartnerPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12 md:mb-16">
         <div className="mb-8 flex justify-center">
            <Link href="/" passHref>
                <Button variant="outline">
                    <Home className="h-5 w-5 mr-2" />
                    Back to Main Page
                </Button>
            </Link>
         </div>
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
          An ML Architecture Firm for Human Capital
        </h1>
        <p className="text-primary mt-4 text-lg md:text-xl max-w-3xl mx-auto">
            We solve the financial industry's most expensive problems: talent churn and regulatory risk. Our empirical learning pipeline is not just an 'EdTech' tool—it's a new category of HR and compliance architecture.
        </p>
      </header>

      <div className="max-w-5xl mx-auto">
        
        <Card className="mb-12 bg-primary/5 border-primary/20">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">
                   Why Partner with The EXAMULATOR?
                </CardTitle>
                <CardDescription>
                    We offer more than just a training platform. We provide a strategic partnership to build a more resilient, competent, and profitable organization.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {institutionalPillars.map((pillar) => (
                    <div key={pillar.title} className="p-4 rounded-lg text-center">
                        <pillar.icon className="w-10 h-10 text-primary mb-3 mx-auto"/>
                        <h3 className="font-headline text-lg font-semibold mb-2">{pillar.title}</h3>
                        <p className="text-sm text-muted-foreground">{pillar.description}</p>
                    </div>
                ))}
            </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="text-center p-8">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">View the Pitch Deck</CardTitle>
                    <CardDescription className="mt-2">
                        Explore our full investment thesis, market analysis, and the technical architecture behind our empirical learning pipeline.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href="/pitchdeck" passHref>
                        <Button size="lg">
                            View Investor Pitch Deck
                        </Button>
                    </Link>
                </CardContent>
            </Card>
            <Card className="text-center p-8">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Discuss a Pilot Program</CardTitle>
                    <CardDescription className="mt-2">
                        Let's discuss how our ML architecture can be deployed on your proprietary content to solve your specific training and compliance challenges.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href="https://www.linkedin.com/company/examulator/" passHref target="_blank" rel="noopener noreferrer">
                        <Button size="lg">
                            <Mail className="mr-2 h-4 w-4" />
                            Contact Us on LinkedIn
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>

      </div>
    </main>
  );
}
