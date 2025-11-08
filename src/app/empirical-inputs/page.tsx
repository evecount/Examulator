
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Home, Eye, BrainCircuit, Activity, SlidersHorizontal, Anchor, Binary, ShieldCheck, Share2 } from 'lucide-react';
import Link from 'next/link';

const cognitiveDissonanceMetrics = [
    { name: 'Mapping Latency', dataPoint: 'Time between viewing Concept A and seeking Concept B.', purpose: 'Measures need for comparison; validates need for comparison tables.', teacherObservation: 'Student is "flicking back and forth" between two related ideas.' },
    { name: 'Error Correction Vector', dataPoint: 'Immediate next action after a wrong answer (re-read, reveal explanation, new question).', purpose: 'Maps the user\'s cognitive recovery path to break a faulty model.', teacherObservation: 'What the student does right after they get a question wrong.' },
    { name: 'Distractor Fixation Score', dataPoint: 'Time spent fixated on a specific incorrect answer option before choosing the correct one.', purpose: 'Identifies "plausible distractors" to target conceptual ambiguity.', teacherObservation: 'Student hesitates on a tempting but incorrect answer.' }
];

const synthesisMetrics = [
    { name: 'Content Distillation Rate', dataPoint: 'Time taken to summarize dense text or ask the AI to do it (e.g., create a table).', purpose: 'Measures the user\'s need for structured synthesis vs. passive reading.', teacherObservation: 'Student prefers summaries and tables over long paragraphs.' },
    { name: 'Tool Invocation Frequency', dataPoint: 'How often a user clicks "show formula", "related concept", etc.', purpose: 'Empirically proves preference for specific learning tools over self-reported styles.', teacherObservation: 'How often the student uses help features like "show formula".' },
    { name: 'Fatigue-Exit Correlation', dataPoint: 'Correlating session interruption with the type of content being displayed just before exit.', purpose: 'Finds the user\'s "Cognitive Kryptonite" to preemptively adapt content format.', teacherObservation: 'The student gets tired or quits when faced with a specific topic.' }
];

const anchoringBiasMetrics = [
    { name: 'Conceptual Return Rate', dataPoint: 'Frequency and speed of returning to review the same incorrect option on a previously answered question.', purpose: 'Strongest signal of being "anchored" to a flawed mental model.', teacherObservation: 'Student keeps going back to the same wrong answer they chose before.' },
    { name: 'Explanation Escape Velocity', dataPoint: 'Time until user clicks "Next" after an explanation is given for a wrong answer.', purpose: 'Measures the effectiveness of the "Why" explanation. Too fast or too slow suggests the explanation failed.', teacherObservation: 'How long the student spends reading the explanation for a wrong answer.' },
    { name: 'Semantic Query Drift', dataPoint: 'Analyzing chatbot/search queries. Is the user asking "What is X?" (Information) or "Why isn\'t Y the answer?" (Dissonance Resolution).', purpose: 'Directly detects when the user is trying to debug their own mental model.', teacherObservation: 'The student starts asking "why" questions instead of "what" questions.' },
    { name: 'Cross-Concept Error Propagation', dataPoint: 'Tracking if a failure on Concept A leads to subsequent errors on conceptually adjacent Concept B.', purpose: 'Maps the "blast radius" of a faulty mental model, showing a foundational flaw.', teacherObservation: 'Getting one topic wrong causes the student to start failing at related topics.' }
];

const bridgeMetrics = [
    { input: 'Mapping Latency', metric: 'Conceptual Distance Score (CDS)', purpose: 'Quantifies Need for Comparison. A short latency suggests the concepts are weak nodes if studied alone, requiring a Conflict Quiz intervention.', teacherObservation: 'Measures how related two concepts are in the student\'s mind.' },
    { input: 'Error Correction Vector', metric: 'Coherence Latency (CL)', purpose: 'Determines the most efficient Recovery Path. If you ask for a new, related question, the AI knows to test for synthesis, not just specific error explanation.', teacherObservation: 'Finds the fastest way to help the student "get it" after a mistake.' },
    { input: 'Distractor Fixation Score', metric: 'Friction Score (Fs)', purpose: 'High fixation means high cognitive friction. It identifies why the struggle occurred, allowing the Agentic M3 to generate highly targeted ambiguity-based new questions.', teacherObservation: 'Measures how much the student struggled with a question.' },
    { input: 'Content Distillation Rate', metric: 'Session Coherence (γ)', purpose: 'Measures Need for Synthesis. A high rate rewards the RL Agent for offering structured data (tables, formulas) preemptively to maintain high engagement (γ).', teacherObservation: 'Shows if the student is engaged or getting bored.' },
    { input: 'Fatigue-Exit Correlation', metric: 'Strategy Outlier Flag (M8 Filter)', purpose: 'Identifies Cognitive Kryptonite. Data is used to flag when the student requires a strategic shift (e.g., from long text to video tutorials) to prevent failure.', teacherObservation: 'Identifies the exact topic or format that makes the student give up.' }
];

const pcmMetrics = [
    { name: 'Intent Specificity', measurement: 'Count of explicit references (file paths, component names, function signatures) vs. abstract requests.', metric: 'Assertion Score', teacherObservation: 'Is the user being specific and clear in their requests?' },
    { name: 'Confidence Score (Human-Provided)', measurement: 'A user-provided float (0.0 to 1.0) indicating how exploratory vs. deterministic a request is.', metric: 'Assurance Score', teacherObservation: 'Is the user sure about what they want, or just exploring ideas?' },
    { name: 'Correction Frequency', measurement: 'Rate of prompts requiring correction or regeneration (e.g., "No, that\'s not right...").', metric: 'Inverse of Coherence Latency', teacherObservation: 'How often does the AI misunderstand the user\'s intent?' },
    { name: 'Example Provision Rate', measurement: 'Frequency of concrete examples (code snippets, data schemas) provided in prompts.', metric: 'Assurance Score', teacherObservation: 'Does the user provide examples to help the AI understand?' }
];


export default function EmpiricalInputsPage() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50">
            <header className="text-center mb-8 md:mb-12 relative">
                <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900 flex items-center justify-center gap-3">
                    <Binary className="w-8 h-8 text-primary" />
                    Empirical Input Schema
                </h1>
                <p className="text-indigo-600 mt-2 text-lg">
                    A live visualization of the data points powering the Examulator Learning Engine.
                </p>
                <Link href="/" passHref className="absolute top-0 left-0">
                    <Button variant="outline">
                        <Home className="mr-2 h-4 w-4" />
                        Hub
                    </Button>
                </Link>
            </header>
            <div className="w-full max-w-7xl mx-auto space-y-12">
                <Card className="border-purple-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><BrainCircuit className="text-purple-600"/>Cognitive Dissonance & Resolution</CardTitle>
                        <CardDescription>Metrics that measure the user's need to resolve conceptual conflict.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[15%]">Variable Name</TableHead>
                                    <TableHead className="w-[25%]">Data Point to Capture</TableHead>
                                    <TableHead className="w-[30%]">Purpose (What the AI Learns)</TableHead>
                                    <TableHead className="w-[30%]">Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {cognitiveDissonanceMetrics.map((item) => (
                                    <TableRow key={item.name}>
                                        <TableCell className="font-bold font-mono text-purple-700">{item.name}</TableCell>
                                        <TableCell className="text-sm">{item.dataPoint}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{item.purpose}</TableCell>
                                        <TableCell className="text-sm italic text-purple-800">{item.teacherObservation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                 <Card className="border-teal-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><SlidersHorizontal className="text-teal-600"/>Synthesis & Efficiency</CardTitle>
                        <CardDescription>Metrics that measure the user's drive to distill complex information into high-density knowledge.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                           <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[15%]">Variable Name</TableHead>
                                    <TableHead className="w-[25%]">Data Point to Capture</TableHead>
                                    <TableHead className="w-[30%]">Purpose (What the AI Learns)</TableHead>
                                    <TableHead className="w-[30%]">Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {synthesisMetrics.map((item) => (
                                    <TableRow key={item.name}>
                                        <TableCell className="font-bold font-mono text-teal-700">{item.name}</TableCell>
                                        <TableCell className="text-sm">{item.dataPoint}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{item.purpose}</TableCell>
                                         <TableCell className="text-sm italic text-teal-800">{item.teacherObservation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                
                <Card className="border-rose-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><Anchor className="text-rose-600"/>Anchoring Bias & "Why" Failures</CardTitle>
                        <CardDescription>Advanced metrics to detect when a user is "stuck" on an incorrect assumption because the core "Why" has not been addressed.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Table>
                           <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[15%]">Variable Name</TableHead>
                                    <TableHead className="w-[25%]">Data Point to Capture</TableHead>
                                    <TableHead className="w-[30%]">Purpose (What the AI Learns)</TableHead>
                                    <TableHead className="w-[30%]">Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {anchoringBiasMetrics.map((item) => (
                                    <TableRow key={item.name}>
                                        <TableCell className="font-bold font-mono text-rose-700">{item.name}</TableCell>
                                        <TableCell className="text-sm">{item.dataPoint}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{item.purpose}</TableCell>
                                        <TableCell className="text-sm italic text-rose-800">{item.teacherObservation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                 <Card className="border-blue-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><Activity className="text-blue-600"/>Bridging Empirical Inputs to Universal Metrics</CardTitle>
                        <CardDescription>Internal Guidance: This table maps how specific empirical inputs feed into the universal complexity metrics that power the core ML pipeline.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[20%]">Your Empirical Input</TableHead>
                                    <TableHead className="w-[20%]">Universal Metric It Feeds</TableHead>
                                    <TableHead className="w-[30%]">Purpose in the ML Pipeline</TableHead>
                                    <TableHead className="w-[30%]">Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {bridgeMetrics.map((item) => (
                                    <TableRow key={item.input}>
                                        <TableCell className="font-bold font-mono text-blue-700">{item.input}</TableCell>
                                        <TableCell className="font-semibold">{item.metric}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{item.purpose}</TableCell>
                                        <TableCell className="text-sm italic text-blue-800">{item.teacherObservation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                <Card className="border-green-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><ShieldCheck className="text-green-600"/>Meta-Metric: Assertion & Assurance</CardTitle>
                        <CardDescription>The universal principle governing the reduction of dissonance in any system—human or AI—through validated, high-confidence interactions.</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground space-y-4">
                       <p>This metric formalizes the insight that the confidence of any system (whether a human student or a code-generating AI) is a direct function of the clarity and validation it receives. It is the "why" behind our own collaborative process.</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-4 bg-muted/50 rounded-lg">
                                <h4 className="font-semibold text-foreground">Assertion (Clarity of Intent)</h4>
                                <p className="mt-1">Reduces ambiguity and lowers the "Friction Score" ($F_s$) by providing explicit constraints, rules, and data schemas. For an AI, this is a clear prompt. For a human, it is a clear definition.</p>
                            </div>
                             <div className="p-4 bg-muted/50 rounded-lg">
                                <h4 className="font-semibold text-foreground">Assurance (Validation of Understanding)</h4>
                                <p className="mt-1">Reduces the "Coherence Latency" ($CL$) by providing concrete examples, reference implementations, and feedback that confirms the system's interpretation is correct. For an AI, this is a code example. For a human, it is a worked problem.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-orange-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><Share2 className="text-orange-600"/>Building the Portable Collaboration Model (PCM): Empirical Inputs</CardTitle>
                        <CardDescription>To make our collaboration empirical, we must define the inputs that measure Assertion and Assurance, allowing the AI to build a model of its human partner.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[20%]">Metric Name</TableHead>
                                    <TableHead className="w-[30%]">Measurement Requirement</TableHead>
                                    <TableHead className="w-[20%]">Core Metric Supported</TableHead>
                                     <TableHead className="w-[30%]">Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {pcmMetrics.map((item) => (
                                    <TableRow key={item.name}>
                                        <TableCell className="font-bold font-mono text-orange-700">{item.name}</TableCell>
                                        <TableCell className="text-sm">{item.measurement}</TableCell>
                                        <TableCell className="text-sm font-semibold text-muted-foreground">{item.metric}</TableCell>
                                        <TableCell className="text-sm italic text-orange-800">{item.teacherObservation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
    

    

    


