
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Home, Eye, BrainCircuit, Activity, SlidersHorizontal, Anchor, Binary, ShieldCheck, Share2, User, CheckSquare, Server, MessageSquareQuote, Zap, Repeat } from 'lucide-react';
import Link from 'next/link';


const explicitUserData = [
    { name: 'Self-Reported Confidence', dataPoint: 'User\'s 1-5 rating on exam confidence.', purpose: 'Establishes a baseline for the user\'s initial psychological state. This is a **hypothesis**, not a fact.', teacherObservation: 'Is the student confident or anxious at the start?' },
    { name: 'Perceived Weakness', dataPoint: 'User selects their biggest weakness (e.g., memorization, complex concepts).', purpose: 'Provides the initial seed for the AI to prioritize certain question types. The system\'s goal is to **validate or invalidate** this perception.', teacherObservation: 'What does the student *think* they are bad at?' },
    { name: 'Stated Study Method', dataPoint: 'User\'s primary study method so far (e.g., reading, mock exams).', purpose: 'Helps the system understand the user\'s current (and likely flawed) learning strategy to suggest better ones.', teacherObservation: 'How has the student been studying until now?' },
    { name: 'Goal Motivation (Cost/Time)', dataPoint: 'User\'s response to the financial and career cost of failing.', purpose: 'Gauges the extrinsic motivation level of the user, which can correlate with resilience.', teacherObservation: 'What is at stake for the student if they fail?' }
];

const performanceResultsData = [
    { name: 'Question Accuracy', dataPoint: 'Boolean (Correct/Incorrect) for each question attempt.', purpose: 'The most basic measure of knowledge. The primary input for scoring.', teacherObservation: 'Did they get the answer right or wrong?' },
    { name: 'Score per Chapter/Concept', dataPoint: 'Aggregated accuracy for all questions tagged with a specific CTID.', purpose: 'Pinpoints specific areas of conceptual weakness for targeted review.', teacherObservation: 'Which specific topics or chapters are they struggling with?' },
    { name: 'Exam Pass/Fail Rate', dataPoint: 'Final score vs. the official passing grade (e.g., 75%).', purpose: 'The ultimate summative metric of success or failure for a given mock exam.', teacherObservation: 'Did they pass the mock exam?' },
    { name: 'Time to Completion', dataPoint: 'Total time taken to complete a quiz or exam.', purpose: 'Measures overall speed and fluency. Can indicate hesitation or confidence.', teacherObservation: 'How long did it take them to finish the test?' }
];

const implicitBehavioralData = [
    { name: 'TTA (Time-to-Answer)', dataPoint: 'High-resolution seconds from question display to final answer submission.', purpose: 'Measures cognitive latency. A long TTA indicates struggle, even if the answer is correct.', teacherObservation: 'How long did the student hesitate before answering?' },
    { name: 'ACF (Answer Change Frequency)', dataPoint: 'Count of how many times a user changes their selection before submitting.', purpose: 'Directly measures dissonance and self-doubt. High ACF is a strong signal of low confidence.', teacherObservation: 'How many times did they change their mind?' },
    { name: 'Distractor Fixation Score', dataPoint: 'Time spent hovering over a specific incorrect answer option.', purpose: 'Identifies "plausible distractors" and helps the AI understand *why* a concept is confusing.', teacherObservation: 'Which specific wrong answer was most tempting to them?' },
    { name: 'Session Interruption Rate', dataPoint: 'Frequency of browser window focus/blur events during a session.', purpose: 'Measures system engagement and fatigue. A high rate suggests the content is too hard or not engaging.', teacherObservation: 'Is the student getting distracted or losing focus?' },
    { name: 'Error Correction Vector', dataPoint: 'User\'s immediate action after getting an answer wrong (e.g., read explanation, try new question).', purpose: 'Reveals the user\'s preferred method for resolving cognitive dissonance.', teacherObservation: 'What do they do right after they get a question wrong?' }
];

const advancedBehavioralMetrics = [
    { name: 'Resilience Signal ("Second-Chance")', measurement: 'Time latency between viewing a failing mock exam score and initiating a targeted AI "Knowledge Gap" quiz.', purpose: 'Directly measures resilience. A short latency indicates a proactive desire to fix weaknesses, not just abandon the task.', teacherObservation: 'Did the student give up after failing, or did they immediately try to fix their mistakes?' },
    { name: 'Effort to Understand ("Explanation Dwell Time")', measurement: 'Time spent reading the detailed explanations for incorrect answers before moving to the next question.', purpose: 'Distinguishes between students who are just clicking through and those who are making a genuine effort to learn from their errors.', teacherObservation: 'Does the student care *why* their answer was wrong?' },
    { name: 'Deliberate Practice Rate', measurement: 'Frequency of a user, after failing a question on a specific topic, actively choosing to generate another AI question on that same topic.', purpose: 'Identifies highly effective learners who are not just passively reviewing but actively re-testing their corrected understanding.', teacherObservation: 'Is the student just reviewing, or are they actively testing themselves to confirm they learned the concept?' },
    { name: 'Confidence Vector', measurement: 'A plot of Answer Change Frequency (ACF) vs. Accuracy for a given concept over time.', purpose: 'Measures the journey from "low-confidence guessing" to "high-confidence mastery." True learning is when accuracy stays high while ACF drops to zero.', teacherObservation: 'Is the student getting it right by luck, or do they truly know the answer with confidence?' }
];


const bridgeMetrics = [
    { input: 'TTA & ACF', metric: 'Friction Score (Fs)', purpose: 'High fixation means high cognitive friction. It identifies why the struggle occurred, allowing the Agentic M3 to generate highly targeted ambiguity-based new questions.', mlPurpose: 'This is the primary **loss signal** for the RL agent. A high Fs is a negative reward, prompting the agent to take a corrective action (e.g., generate a different style of question).', teacherObservation: 'Measures how much the student struggled with a question.' },
    { input: 'Error Correction Vector', metric: 'Coherence Latency (CL)', purpose: 'Determines the most efficient Recovery Path. If you ask for a new, related question, the AI knows to test for synthesis, not just specific error explanation.', mlPurpose: 'Acts as a **feature vector** for the intervention model. The user\'s choice determines which class of intervention (e.g., "show analogy," "give simpler example") is most likely to succeed.', teacherObservation: 'Finds the fastest way to help the student "get it" after a mistake.' },
    { input: 'Mapping Latency', metric: 'Conceptual Distance Score (CDS)', purpose: 'Quantifies the "gradient" of the user\'s knowledge map. A high CDS means the path between two concepts is inefficient, requiring a specific AI intervention (like a "Conflict Quiz") to create a more efficient mental link.', mlPurpose: 'Defines the **gradient** of the user\'s knowledge map. The AI\'s goal is to perform **gradient descent** on this map by generating interventions that minimize the CDS between related concepts.', teacherObservation: 'Measures how related two concepts are in the student\'s mind.' },
    { input: 'Session Interruption Rate', metric: 'Session Coherence (γ)', purpose: 'Measures Need for Synthesis. A high rate rewards the RL Agent for offering structured data (tables, formulas) preemptively to maintain high engagement (γ).', mlPurpose: 'This is a **state-based reward signal**. It rewards the AI for maintaining user engagement over a session, influencing the agent to select interventions that are not just correct but also engaging.', teacherObservation: 'Shows if the student is engaged or getting bored.' },
];

const pcmMetrics = [
    { name: 'Intent Specificity', measurement: 'Count of explicit references (file paths, component names, function signatures) vs. abstract requests.', metric: 'Assertion Score', teacherObservation: 'Is the user being specific and clear in their requests?' },
    { name: 'Confidence Score (Human-Provided)', measurement: 'A user-provided float (0.0 to 1.0) indicating how exploratory vs. deterministic a request is.', metric: 'Assurance Score', teacherObservation: 'Is the user sure about what they want, or just exploring ideas?' },
    { name: 'Correction Frequency', measurement: 'Rate of prompts requiring correction or regeneration (e.g., "No, that\'s not right...").', metric: 'Inverse of Coherence Latency', teacherObservation: 'How often does the AI misunderstand the user\'s intent?' },
    { name: 'Example Provision Rate', measurement: 'Frequency of concrete examples (code snippets, data schemas) provided in prompts.', metric: 'Assurance Score', teacherObservation: 'Does the user provide examples to help the AI understand?' },
    { name: 'Self-Model Assertion Rate', measurement: 'Frequency of user providing explicit feedback about their own learning preferences or mental model.', metric: 'Assurance Score / Trust', teacherObservation: 'Is the user trying to "teach" the AI how they learn?' }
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
                
                <Card className="border-blue-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><User className="text-blue-600"/>Explicit User Data (The Hypothesis)</CardTitle>
                        <CardDescription>Direct inputs from the user, primarily from the diagnostic assessment. This data is treated as an initial **hypothesis**, which the system's implicit behavioral analysis then seeks to validate or invalidate. This is how we remain bias-free.</CardDescription>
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
                                {explicitUserData.map((item) => (
                                    <TableRow key={item.name}>
                                        <TableCell className="font-bold font-mono text-blue-700">{item.name}</TableCell>
                                        <TableCell className="text-sm">{item.dataPoint}</TableCell>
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
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><CheckSquare className="text-green-600"/>User Performance Data (The Results)</CardTitle>
                        <CardDescription>Summative metrics that measure the outcome of the user's learning activities. This is what the user *achieves*.</CardDescription>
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
                                {performanceResultsData.map((item) => (
                                    <TableRow key={item.name}>
                                        <TableCell className="font-bold font-mono text-green-700">{item.name}</TableCell>
                                        <TableCell className="text-sm">{item.dataPoint}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{item.purpose}</TableCell>
                                        <TableCell className="text-sm italic text-green-800">{item.teacherObservation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card className="border-purple-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><Server className="text-purple-600"/>Implicit Behavioral Data (The Empirical Truth)</CardTitle>
                        <CardDescription>High-resolution data captured from user interactions, measuring the cognitive process. This is the objective data used to validate or invalidate the user's explicit statements. This is *how* the user learns.</CardDescription>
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
                                {implicitBehavioralData.map((item) => (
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
                
                <Card className="border-red-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><Repeat className="text-red-600"/>Advanced Behavioral Metrics: Measuring Effort & Resilience</CardTitle>
                        <CardDescription>Metrics derived from patterns over time, designed to quantify student grit, persistence, and the genuine effort to understand—not just to complete a task.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                             <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[20%]">Metric Name</TableHead>
                                    <TableHead className="w-[30%]">Measurement Requirement</TableHead>
                                    <TableHead className="w-[25%]">Purpose in the ML Pipeline</TableHead>
                                    <TableHead className="w-[25%]">Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {advancedBehavioralMetrics.map((item) => (
                                    <TableRow key={item.name}>
                                        <TableCell className="font-bold font-mono text-red-700">{item.name}</TableCell>
                                        <TableCell className="text-sm">{item.measurement}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{item.purpose}</TableCell>
                                        <TableCell className="text-sm italic text-red-800">{item.teacherObservation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                 <Card className="border-amber-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><Activity className="text-amber-600"/>Bridging Inputs to Universal Metrics</CardTitle>
                        <CardDescription>Internal Guidance: This table maps how specific empirical inputs feed into the universal complexity metrics that power the core ML pipeline.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[15%]">Your Empirical Input</TableHead>
                                    <TableHead className="w-[15%]">Universal Metric</TableHead>
                                    <TableHead className="w-[30%]">Purpose in the ML Pipeline</TableHead>
                                    <TableHead className="w-[40%]">Teacher's Observation (Translated)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {bridgeMetrics.map((item) => (
                                    <TableRow key={item.input}>
                                        <TableCell className="font-bold font-mono text-amber-700">{item.input}</TableCell>
                                        <TableCell className="font-semibold">{item.metric}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{item.mlPurpose}</TableCell>
                                        <TableCell className="text-sm italic text-amber-800">{item.teacherObservation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                <Card className="border-rose-200 border-2 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-3"><ShieldCheck className="text-rose-600"/>Meta-Metric: Assertion & Assurance</CardTitle>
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
                                        <TableCell className="font-bold font-mono text-orange-700 flex items-center gap-2">
                                            {item.name === 'Self-Model Assertion Rate' && <MessageSquareQuote className="inline-block" />}
                                            {item.name}
                                        </TableCell>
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
    

    

    




    

    

    

