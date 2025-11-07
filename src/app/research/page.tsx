
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Mail, SlidersHorizontal, BrainCircuit, TestTube2, Database } from 'lucide-react';
import Link from 'next/link';

const architecturePillars = [
    {
        title: '1. Dynamic State Modeling Framework (DSMF)',
        description: 'At the core is a mathematical model representing a learner\'s "knowledge state" as a vector. Each element corresponds to a core concept, and its value represents mastery. Our AI\'s goal is to move this vector towards a target "mastery state" in the most efficient path possible.',
        icon: SlidersHorizontal
    },
    {
        title: '2. Bayesian Inference for Knowledge Gap Identification',
        description: 'We use Bayesian methods to update the learner\'s knowledge state vector based on their responses. A wrong answer on a "bottleneck" concept provides a stronger signal, leading to a more significant update and a higher probability of re-testing that concept.',
        icon: TestTube2
    },
    {
        title: '3. Multi-Layered Data Ingestion',
        description: 'The model ingests three layers of data: a) Explicit diagnostic data (from the survey), b) Performance data (from mock exams and AI quizzes), and c) Behavioral data (time-to-answer, confidence shifts). This creates a rich, high-dimensional dataset for each learner.',
        icon: Database
    },
    {
        title: '4. Generative AI as a Personalized Intervention Tool',
        description: 'Genkit is not just a question generator; it\'s a real-time intervention engine. When a knowledge gap is identified, the AI is prompted to generate a new question-explanation pair specifically designed to address that gap, acting as a targeted cognitive intervention.',
        icon: BrainCircuit
    }
];

export default function ResearchPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12 md:mb-16">
         <div className="mb-8 flex justify-center">
            <Link href="/" passHref>
                <Button variant="outline">
                    <Home className="h-5 w-5 mr-2" />
                    Go to Main Hub
                </Button>
            </Link>
         </div>
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
          A Machine Learning Pipeline for Human Learning
        </h1>
        <p className="text-primary mt-4 text-lg md:text-xl max-w-3xl mx-auto">
            This is not Edutech. This is a system that learns how people learn, designed to model and optimize the path to mastery for any subject.
        </p>
      </header>

      <div className="max-w-5xl mx-auto">
        
        <Card className="mb-12 bg-primary/5 border-primary/20">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">
                    Our Thesis: From Data to Dynamic Intervention
                </CardTitle>
                <CardDescription>
                    Standardized learning fails because it treats all minds as identical. Our architecture is built on a different premise: by modeling the unique cognitive state of each learner through a continuous data pipeline, we can deliver hyper-personalized interventions that dramatically accelerate mastery. The EXAMULATOR is the first application of this pipeline.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {architecturePillars.map((pillar) => (
                    <div key={pillar.title} className="p-4 rounded-lg">
                        <pillar.icon className="w-10 h-10 text-primary mb-3"/>
                        <h3 className="font-headline text-lg font-semibold mb-2">{pillar.title}</h3>
                        <p className="text-sm text-muted-foreground">{pillar.description}</p>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card className="text-center p-8">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Invest in the Future of Learning</CardTitle>
                <CardDescription className="mt-2">
                    We are seeking partners and investors who share our vision for a data-driven, personalized approach to education and professional development.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Link href="https://www.linkedin.com/company/examulator/" passHref target="_blank" rel="noopener noreferrer">
                    <Button size="lg">
                        <Mail className="mr-2 h-4 w-4" />
                        Contact Us for a Technical Deep-Dive
                    </Button>
                </Link>
            </CardContent>
        </Card>

      </div>
    </main>
  );
}
