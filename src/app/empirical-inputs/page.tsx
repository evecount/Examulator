
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const explicitData = [
    { variable: 'Self-Reported Confidence', point: "User's 1-5 rating on exam confidence.", purpose: "Establishes a baseline for the user's initial psychological state. This is a **hypothesis**, not a fact.", observation: "Is the student confident or anxious at the start?" },
    { variable: 'Perceived Weakness', point: "User selects their biggest weakness (e.g., memorization, complex concepts).", purpose: "Provides the initial seed for the AI to prioritize certain question types. The system's goal is to **validate or invalidate** this perception.", observation: "What does the student *think* they are bad at?" },
    { variable: 'Stated Study Method', point: "User's primary study method so far (e.g., reading, mock exams).", purpose: "Helps the system understand the user's current (and likely flawed) learning strategy to suggest better ones.", observation: "How has the student been studying until now?" },
    { variable: 'Goal Motivation (Cost/Time)', point: "User's response to the financial and career cost of failing.", purpose: "Gauges the extrinsic motivation level of the user, which can correlate with resilience.", observation: "What is at stake for the student if they fail?" },
];

const performanceData = [
    { variable: 'Question Accuracy', point: "Boolean (Correct/Incorrect) for each question attempt.", purpose: "The most basic measure of knowledge. The primary input for scoring.", observation: "Did they get the answer right or wrong?" },
    { variable: 'Score per Chapter/Concept', point: "Aggregated accuracy for all questions tagged with a specific CTID.", purpose: "Pinpoints specific areas of conceptual weakness for targeted review.", observation: "Which specific topics or chapters are they struggling with?" },
    { variable: 'Exam Pass/Fail Rate', point: "Final score vs. the official passing grade (e.g., 75%).", purpose: "The ultimate summative metric of success or failure for a given mock exam.", observation: "Did they pass the mock exam?" },
    { variable: 'Time to Completion', point: "Total time taken to complete a quiz or exam.", purpose: "Measures overall speed and fluency. Can indicate hesitation or confidence.", observation: "How long did it take them to finish the test?" },
];

const behavioralData = [
    { variable: 'TTA (Time-to-Answer)', point: "High-resolution seconds from question display to final answer submission.", purpose: "Measures cognitive latency. A long TTA indicates struggle, even if the answer is correct.", observation: "How long did the student hesitate before answering?" },
    { variable: 'ACF (Answer Change Frequency)', point: "Count of how many times a user changes their selection before submitting.", purpose: "Directly measures dissonance and self-doubt. High ACF is a strong signal of low confidence.", observation: "How many times did they change their mind?" },
    { variable: 'Distractor Fixation Score', point: "Time spent hovering over a specific incorrect answer option.", purpose: 'Identifies "plausible distractors" and helps the AI understand *why* a concept is confusing.', observation: "Which specific wrong answer was most tempting to them?" },
    { variable: 'Session Interruption Rate', point: "Frequency of browser window focus/blur events during a session.", purpose: "Measures system engagement and fatigue. A high rate suggests the content is too hard or not engaging.", observation: "Is the student getting distracted or losing focus?" },
    { variable: 'Error Correction Vector', point: "User's immediate action after getting an answer wrong (e.g., read explanation, try new question).", purpose: "Reveals the user's preferred method for resolving cognitive dissonance.", observation: "What do they do right after they get a question wrong?" },
];

const advancedBehavioralData = [
    { metric: 'Resilience Signal ("Second-Chance")', requirement: 'Time latency between viewing a failing mock exam score and initiating a targeted AI "Knowledge Gap" quiz.', purpose: "Directly measures resilience. A short latency indicates a proactive desire to fix weaknesses, not just abandon the task.", observation: "Did the student give up after failing, or did they immediately try to fix their mistakes?" },
    { metric: 'Effort to Understand ("Explanation Dwell Time")', requirement: 'Time spent reading the detailed explanations for incorrect answers before moving to the next question.', purpose: "Distinguishes between students who are just clicking through and those who are making a genuine effort to learn from their errors.", observation: "Does the student care *why* their answer was wrong?" },
    { metric: 'Deliberate Practice Rate', requirement: 'Frequency of a user, after failing a question on a specific topic, actively choosing to generate another AI question on that same topic.', purpose: "Identifies highly effective learners who are not just passively reviewing but actively re-testing their corrected understanding.", observation: "Is the student just reviewing, or are they actively testing themselves to confirm they learned the concept?" },
    { metric: 'Confidence Vector', requirement: 'A plot of Answer Change Frequency (ACF) vs. Accuracy for a given concept over time.', purpose: 'Measures the journey from "low-confidence guessing" to "high-confidence mastery." True learning is when accuracy stays high while ACF drops to zero.', observation: "Is the student getting it right by luck, or do they truly know the answer with confidence?" },
];

const bridgingMetrics = [
    { input: 'TTA & ACF', metric: 'Friction Score (Fs)', purpose: 'High fixation means high cognitive friction. It identifies why the struggle occurred, allowing the Agentic M3 to generate highly targeted ambiguity-based new questions.', observation: 'This is the primary **loss signal** for the RL agent. A high Fs is a negative reward, prompting the agent to take a corrective action (e.g., generate a different style of question).' },
    { input: 'Error Correction Vector', metric: 'Coherence Latency (CL)', purpose: 'Determines the most efficient Recovery Path. If you ask for a new, related question, the AI knows to test for synthesis, not just specific error explanation.', observation: 'Acts as a **feature vector** for the intervention model. The user\'s choice determines which class of intervention (e.g., "show analogy," "give simpler example") is most likely to succeed.' },
    { input: 'Mapping Latency', metric: 'Conceptual Distance Score (CDS)', purpose: 'Quantifies the "gradient" of the user\'s knowledge map. A high CDS means the path between two concepts is inefficient, requiring a specific AI intervention (like a "Conflict Quiz") to create a more efficient mental link.', observation: "Defines the **gradient** of the user's knowledge map. The AI's goal is to perform **gradient descent** on this map by generating interventions that minimize the CDS between related concepts." },
    { input: 'Session Interruption Rate', metric: 'Session Coherence (γ)', purpose: 'Measures Need for Synthesis. A high rate rewards the RL Agent for offering structured data (tables, formulas) preemptively to maintain high engagement (γ).', observation: 'This is a **state-based reward signal**. It rewards the AI for maintaining user engagement over a session, influencing the agent to select interventions that are not just correct but also engaging.' },
];

const pcmInputs = [
    { metric: 'Intent Specificity', requirement: 'Count of explicit references (file paths, component names, function signatures) vs. abstract requests.', coreMetric: 'Assertion Score', observation: 'Is the user being specific and clear in their requests?' },
    { metric: 'Confidence Score (Human-Provided)', requirement: 'A user-provided float (0.0 to 1.0) indicating how exploratory vs. deterministic a request is.', coreMetric: 'Assurance Score', observation: 'Is the user sure about what they want, or just exploring ideas?' },
    { metric: 'Correction Frequency', requirement: 'Rate of prompts requiring correction or regeneration (e.g., "No, that\'s not right...").', coreMetric: 'Inverse of Coherence Latency', observation: 'How often does the AI misunderstand the user\'s intent?' },
    { metric: 'Example Provision Rate', requirement: 'Frequency of concrete examples (code snippets, data schemas) provided in prompts.', coreMetric: 'Assurance Score', observation: 'Does the user provide examples to help the AI understand?' },
    { metric: 'Self-Model Assertion Rate', requirement: 'Frequency of user providing explicit feedback about their own learning preferences or mental model.', coreMetric: 'Assurance Score / Trust', observation: 'Is the user trying to "teach" the AI how they learn?' },
];


export default function EmpiricalInputsPage() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50">
            <header className="text-center mb-12 relative">
                <Link href="/" passHref className="absolute top-0 left-0">
                    <Button variant="outline">
                        <Home className="mr-2 h-4 w-4" /> Hub
                    </Button>
                </Link>
                <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
                    Empirical Input Schema
                </h1>
                <p className="text-primary mt-2 text-lg">
                    A live visualization of the data points powering the Examulator Learning Engine.
                </p>
            </header>

            <div className="space-y-12">
                <Card>
                    <CardHeader>
                        <CardTitle>1. Explicit User Data (The Hypothesis)</CardTitle>
                        <p className="text-sm text-muted-foreground pt-2">Direct inputs from the user, primarily from the diagnostic assessment. This data is treated as an initial <strong>hypothesis</strong>, which the system's implicit behavioral analysis then seeks to validate or invalidate. This is how we remain bias-free.</p>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Variable Name</TableHead>
                                    <TableHead>Data Point to Capture</TableHead>
                                    <TableHead>Purpose (What the AI Learns)</TableHead>
                                    <TableHead>Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {explicitData.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-bold">{item.variable}</TableCell>
                                        <TableCell>{item.point}</TableCell>
                                        <TableCell dangerouslySetInnerHTML={{ __html: item.purpose }} />
                                        <TableCell className="italic text-muted-foreground">{item.observation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>2. User Performance Data (The Results)</CardTitle>
                        <p className="text-sm text-muted-foreground pt-2">Summative metrics that measure the outcome of the user's learning activities. This is what the user <em>achieves</em>.</p>
                    </CardHeader>
                    <CardContent>
                        <Table>
                             <TableHeader>
                                <TableRow>
                                    <TableHead>Variable Name</TableHead>
                                    <TableHead>Data Point to Capture</TableHead>
                                    <TableHead>Purpose (What the AI Learns)</TableHead>
                                    <TableHead>Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {performanceData.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-bold">{item.variable}</TableCell>
                                        <TableCell>{item.point}</TableCell>
                                        <TableCell>{item.purpose}</TableCell>
                                        <TableCell className="italic text-muted-foreground">{item.observation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>3. Implicit Behavioral Data (The Empirical Truth)</CardTitle>
                        <p className="text-sm text-muted-foreground pt-2">High-resolution data captured from user interactions, measuring the cognitive process. This is the objective data used to validate or invalidate the user's explicit statements. This is <em>how</em> the user learns.</p>
                    </CardHeader>
                    <CardContent>
                        <Table>
                             <TableHeader>
                                <TableRow>
                                    <TableHead>Variable Name</TableHead>
                                    <TableHead>Data Point to Capture</TableHead>
                                    <TableHead>Purpose (What the AI Learns)</TableHead>
                                    <TableHead>Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {behavioralData.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-bold">{item.variable}</TableCell>
                                        <TableCell>{item.point}</TableCell>
                                        <TableCell dangerouslySetInnerHTML={{ __html: item.purpose }} />
                                        <TableCell className="italic text-muted-foreground">{item.observation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>4. Advanced Behavioral Metrics: Measuring Effort & Resilience</CardTitle>
                        <p className="text-sm text-muted-foreground pt-2">Metrics derived from patterns over time, designed to quantify student grit, persistence, and the genuine effort to understand—not just to complete a task.</p>
                    </CardHeader>
                    <CardContent>
                        <Table>
                             <TableHeader>
                                <TableRow>
                                    <TableHead>Metric Name</TableHead>
                                    <TableHead>Measurement Requirement</TableHead>
                                    <TableHead>Purpose in the ML Pipeline</TableHead>
                                    <TableHead>Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {advancedBehavioralData.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-bold">{item.metric}</TableCell>
                                        <TableCell>{item.requirement}</TableCell>
                                        <TableCell dangerouslySetInnerHTML={{ __html: item.purpose }} />
                                        <TableCell className="italic text-muted-foreground">{item.observation}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>5. Bridging Inputs to Universal Metrics</CardTitle>
                        <p className="text-sm text-muted-foreground pt-2">Internal Guidance: This table maps how specific empirical inputs feed into the universal complexity metrics that power the core ML pipeline.</p>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Your Empirical Input</TableHead>
                                    <TableHead>Universal Metric</TableHead>
                                    <TableHead>Purpose in the ML Pipeline</TableHead>
                                    <TableHead>Teacher's Observation (Translated)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {bridgingMetrics.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-bold">{item.input}</TableCell>
                                        <TableCell className="font-semibold">{item.metric}</TableCell>
                                        <TableCell dangerouslySetInnerHTML={{ __html: item.purpose }} />
                                        <TableCell className="italic text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.observation }} />
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>6. Meta-Metric: Assertion & Assurance</CardTitle>
                        <p className="text-sm text-muted-foreground pt-2">The universal principle governing the reduction of dissonance in any system—human or AI—through validated, high-confidence interactions. This is the "why" behind our own collaborative process.</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p><strong>Assertion (Clarity of Intent):</strong> Reduces ambiguity and lowers the "Friction Score" ($F_s$) by providing explicit constraints, rules, and data schemas. For an AI, this is a clear prompt. For a human, it is a clear definition.</p>
                        <p><strong>Assurance (Validation of Understanding):</strong> Reduces the "Coherence Latency" ($CL$) by providing concrete examples, reference implementations, and feedback that confirms the system's interpretation is correct. For an AI, this is a code example. For a human, it is a worked problem.</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>7. Building the Portable Collaboration Model (PCM): Empirical Inputs</CardTitle>
                         <p className="text-sm text-muted-foreground pt-2">To make our collaboration empirical, we must define the inputs that measure Assertion and Assurance, allowing the AI to build a model of its human partner.</p>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Metric Name</TableHead>
                                    <TableHead>Measurement Requirement</TableHead>
                                    <TableHead>Core Metric Supported</TableHead>
                                    <TableHead>Teacher's Observation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {pcmInputs.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-bold">{item.metric}</TableCell>
                                        <TableCell>{item.requirement}</TableCell>
                                        <TableCell>{item.coreMetric}</TableCell>
                                        <TableCell className="italic text-muted-foreground">{item.observation}</TableCell>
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

