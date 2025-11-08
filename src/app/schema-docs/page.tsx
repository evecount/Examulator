
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Home, Binary } from 'lucide-react';
import Link from 'next/link';

const schemaSections = [
    {
        title: "1. Explicit User Data (The Hypothesis)",
        description: "Direct inputs from the user, primarily from the diagnostic assessment. This data is treated as an initial hypothesis to be validated by behavioral analysis.",
        fields: [
            { name: 'Self-Reported Confidence', type: 'Integer (1-5)', purpose: 'Establishes a baseline for the user\'s initial psychological state.' },
            { name: 'Perceived Weakness', type: 'String (Enum)', purpose: 'Provides the initial seed for the AI to prioritize certain question types.' },
            { name: 'Stated Study Method', type: 'String (Enum)', purpose: 'Helps the system understand the user\'s current learning strategy.' },
            { name: 'Goal Motivation (Cost/Time)', type: 'String (Enum)', purpose: 'Gauges the extrinsic motivation level of the user.' }
        ]
    },
    {
        title: "2. User Performance Data (The Results)",
        description: "Summative metrics that measure the outcome of the user's learning activities.",
        fields: [
            { name: 'Question Accuracy', type: 'Boolean', purpose: 'The most basic measure of knowledge.' },
            { name: 'Score per Chapter/Concept (CTID)', type: 'Float', purpose: 'Pinpoints specific areas of conceptual weakness.' },
            { name: 'Exam Pass/Fail Rate', type: 'Boolean', purpose: 'The ultimate summative metric of success or failure for a mock exam.' },
            { name: 'Time to Completion', type: 'Integer (seconds)', purpose: 'Measures overall speed and fluency.' }
        ]
    },
    {
        title: "3. Implicit Behavioral Data (System Logs)",
        description: "High-resolution data captured from user interactions, measuring the cognitive process.",
        fields: [
            { name: 'TTA (Time-to-Answer)', type: 'Float (seconds)', purpose: 'Measures cognitive latency. A long TTA indicates struggle.' },
            { name: 'ACF (Answer Change Frequency)', type: 'Integer', purpose: 'Directly measures dissonance and self-doubt.' },
            { name: 'Distractor Fixation Score', type: 'Float (seconds)', purpose: 'Identifies "plausible distractors" and helps the AI understand why a concept is confusing.' },
            { name: 'Session Interruption Rate', type: 'Float', purpose: 'Measures system engagement and fatigue.' },
            { name: 'Error Correction Vector', type: 'String (Enum)', purpose: 'Reveals the user\'s preferred method for resolving cognitive dissonance.' }
        ]
    },
    {
        title: "4. Advanced Behavioral Metrics (Effort & Resilience)",
        description: "Metrics derived from patterns over time, designed to quantify student grit and persistence.",
        fields: [
            { name: 'Resilience Signal ("Second-Chance")', type: 'Integer (seconds)', purpose: 'Time latency between failing an exam and initiating a targeted recovery quiz. Measures resilience.' },
            { name: 'Effort to Understand ("Explanation Dwell Time")', type: 'Float (seconds)', purpose: 'Time spent reading explanations for incorrect answers. Measures genuine effort.' },
            { name: 'Deliberate Practice Rate', type: 'Integer', purpose: 'Frequency of a user re-testing themselves on a specific concept after failing it.' },
            { name: 'Confidence Vector', type: 'Float (ACF vs. Accuracy)', purpose: 'Measures the journey from guessing to mastery by plotting accuracy against answer changes over time.' }
        ]
    }
];

export default function SchemaDocsPage() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50">
            <header className="text-center mb-8 md:mb-12 relative">
                <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900 flex items-center justify-center gap-3">
                    <Binary className="w-8 h-8 text-primary" />
                    Empirical Input Schema Specification
                </h1>
                <p className="text-indigo-600 mt-2 text-lg max-w-3xl mx-auto">
                    A consolidated specification of all empirical data points collected by the Examulator Learning Engine, organized by data source.
                </p>
                <Link href="/" passHref className="absolute top-0 left-0">
                    <Button variant="outline">
                        <Home className="mr-2 h-4 w-4" />
                        Hub
                    </Button>
                </Link>
            </header>
            <div className="w-full max-w-5xl mx-auto space-y-8">
                {schemaSections.map((section) => (
                    <Card key={section.title} className="shadow-lg">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">{section.title}</CardTitle>
                            <CardDescription>{section.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[30%]">Field Name</TableHead>
                                        <TableHead className="w-[20%]">Data Type</TableHead>
                                        <TableHead className="w-[50%]">Purpose</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {section.fields.map((field) => (
                                        <TableRow key={field.name}>
                                            <TableCell className="font-bold font-mono text-sm">{field.name}</TableCell>
                                            <TableCell className="font-mono text-sm text-muted-foreground">{field.type}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground">{field.purpose}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>
    );
}
