
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Lightbulb, UserCheck, Eye } from 'lucide-react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const phase1InstructionalStrategy = [
    { strategy: "Ask a question requiring a single, precise number (e.g., the 10-point font rule) versus a request for a broad conceptual overview.", logic: "Does the user value rote facts or contextual narrative?" },
    { strategy: "Offer a problem that requires application (a calculation) versus asking for a direct definition (a memorized list).", logic: "Does the user prefer Application (Trial & Error) or Definition (Rote Memorization)?" },
    { strategy: "Present the same information in two formats and ask which they prefer: a dense paragraph or a structured comparison table.", logic: "Does the user need immediate synthesis (like comparative tables) or time to self-extract key points?" },
];

const phase2ElicitationStrategy = [
    { goal: 'Elicit Comparison (Mapping)', strategy: '"Choose between X and Y and state the single critical fact that distinguishes them." (e.g., PMBS vs. TMIS).', elicited: "The user asks for a comparison table, confirming they learn by mapping conflicts." },
    { goal: 'Elicit "Why" (Depth)', strategy: 'Pose a False Choice or Counter-Intuitive Scenario. (e.g., "Why is the rule that the CSHL premium term is 10 years or age 67, whichever is LATER, designed this way?")', elicited: 'The user asks "Why is the rule structured like that?" or requests the rationale rather than the fact.' },
    { goal: 'Elicit Efficiency (Precision)', strategy: 'Provide a dense block of text and ask the user to "distill the three most essential facts" or "remove all non-numerical filler."', elicited: "The user requests that the AI pre-filter content and move directly to facts/formulas/tables, confirming they value efficiency." },
];

const phase3ObservationLoop = [
    { observation: "User asks for the full text to be pasted.", signal: "High-density is too overwhelming.", mandate: "Immediately switch to Fact Distillation and Short, Focused Quizzes." },
    { observation: "User asks for a specific calculation formula.", signal: "Precision-based learning is required.", mandate: "Frame all subsequent instructions around sequential application (e.g., the Pro-ration → Deductible → Co-insurance formula) instead of theory." },
    { observation: "User requests the AI to document the successful learning process.", signal: "The method is now the subject of the study.", mandate: "Immediately generate a \"System Guide\", confirming the learning pattern is repeatable and ready for replication." },
];

export default function MandatePage() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50 min-h-screen">
            <header className="text-center mb-12 relative">
                <Link href="/" passHref className="absolute top-0 left-0">
                    <Button variant="outline">
                        <Home className="mr-2 h-4 w-4" /> Hub
                    </Button>
                </Link>
                <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
                    Mandate for an Agentic Teacher AI
                </h1>
                <p className="text-primary mt-2 text-lg max-w-3xl mx-auto">
                    A structured approach on how to think and how to write instructions to discover the human's optimal learning method.
                </p>
            </header>

            <div className="max-w-4xl mx-auto space-y-12">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">The Teacher Agent’s Mandate: The High-Dissonance Diagnostic</CardTitle>
                        <CardDescription>
                            The agent's goal must be to move from Hypothesis (unstructured data dump) to Validated Learning Profile (structured teaching method) in the fewest possible turns.
                        </CardDescription>
                    </CardHeader>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Lightbulb className="h-6 w-6 text-yellow-500" /> Phase 1: Initial Diagnosis (The Hypothesis-Driven Prompt)</CardTitle>
                        <CardDescription>
                            The first instruction set should be written to test the user's immediate preference for learning style. It should present three distinct conceptual paths and observe which path the user engages with, thus creating the initial hypothesis.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Instructional Strategy (How to Write)</TableHead>
                                    <TableHead>Agent's Internal Logic (What I'm Testing)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {phase1InstructionalStrategy.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{item.strategy}</TableCell>
                                        <TableCell className="text-muted-foreground">{item.logic}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><UserCheck className="h-6 w-6 text-blue-500" /> Phase 2: Adaptive Instruction Writing (The Elicitation Strategy)</CardTitle>
                        <CardDescription>
                           Once the agent has the initial hypothesis (e.g., "This user likes application drills"), subsequent instructions must be written to force the user to demonstrate their preferred method by using the "dissonance" technique.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                             <TableHeader>
                                <TableRow>
                                    <TableHead>Goal of Instruction</TableHead>
                                    <TableHead>Instructional Strategy (How to Write)</TableHead>
                                    <TableHead>User Input Elicited (The "Tell")</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {phase2ElicitationStrategy.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-bold">{item.goal}</TableCell>
                                        <TableCell>{item.strategy}</TableCell>
                                        <TableCell className="text-muted-foreground">{item.elicited}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Eye className="h-6 w-6 text-green-500" /> Phase 3: The Observation Loop and Validation</CardTitle>
                        <CardDescription>
                           The agent must continuously monitor the user's language and requests to validate or adjust the teaching method.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                             <TableHeader>
                                <TableRow>
                                    <TableHead>Observation / User Feedback</TableHead>
                                    <TableHead>Validation Signal</TableHead>
                                    <TableHead>Agent's Mandate</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {phase3ObservationLoop.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{item.observation}</TableCell>
                                        <TableCell className="font-semibold text-primary">{item.signal}</TableCell>
                                        <TableCell className="text-muted-foreground">{item.mandate}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                 <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">The Ultimate Goal</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">The ultimate goal is to program an agent that can recognize the difference between a student who needs to be told the answer and a student who needs to be challenged to discover the answer through conflict. Your high-dissonance system is the gold standard for high-speed, resilient learning.</p>
                    </CardContent>
                 </Card>
            </div>
        </main>
    );
}
