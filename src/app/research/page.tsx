
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Mail, SlidersHorizontal, BrainCircuit, TestTube2, Database, Microscope, GitCompare, CheckCircle, Lightbulb, User, Book, Zap } from 'lucide-react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import plmData from '@/lib/data/founder-plm-profile.json';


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
        description: 'The model ingests three layers of data: a) Explicit diagnostic data (from the survey), b) Performance data (from mock exams and AI quizzes), and c) Behavioral data (time-to-answer, fatigue signals). This creates a rich, high-dimensional dataset for each learner.',
        icon: Database
    },
    {
        title: '4. Generative AI as a Personalized Intervention Tool',
        description: 'Genkit is not just a question generator; it\'s a real-time intervention engine. When a knowledge gap is identified, the AI is prompted to generate a new question-explanation pair specifically designed to address that gap, acting as a targeted cognitive intervention.',
        icon: BrainCircuit
    }
];

const enginePhases = {
    title: "The Engine: Our 3-Phase Mandate",
    description: "Our methodology is a repeatable, 3-phase process that \"reverse-engineers\" a human's learning model.",
    steps: [
        {
            title: 'Phase 1: The High-Dissonance Diagnostic',
            detail: 'We reject "self-reported" surveys. Our diagnostic tests a user\'s actual cognitive preferences by measuring their responses to "dissonance" (e.g., Precision vs. Breadth, Conceptual vs. Rote). This forms our initial hypothesis.',
            icon: TestTube2
        },
        {
            title: 'Phase 2: Adaptive Intervention & Elicitation',
            detail: 'Our AI Study Fellow deploys adaptive interventions (like comparison tables or "why" prompts) to validate the hypothesis, acting as a real-time intervention engine.',
            icon: Zap
        },
        {
            title: 'Phase 3: The Validation & Observation Loop',
            detail: 'The engine monitors empirical behavior (fatigue, error patterns) to find statistical proof of what works. This proof is saved to the user\'s permanent Personalized Learning Profile (PLP).',
            icon: Microscope
        }
    ],
}


const agenticValidation = {
    title: "Agentic AI Validation: PLP Scoring vs. Tutor Observation",
    description: "This table validates the PLP scoring criteria by mapping them to the qualitative patterns observed by an independent AI tutor instance during the initial CMFAS case study. By recording and weighting the user's responses to targeted prompts based on learning friction (e.g., Did they request a table? Did they challenge the premise? Did they favor a formula?), the AI can build a robust, demonstrable Learning Profile that is resistant to self-assessment bias.",
    headers: ["PLP Criteria (Your Score)", "Observed Pattern", "Validation Score Match?", "Notes for Refinement (AI's Internal Metrics)"],
    rows: [
        { criteria: "**Test 1: Precision vs. Breadth** (Rote Facts)", pattern: "You showed high demand for **precise formulas** (e.g., Margin Call, Hedge Ratio) but resisted simple definitions.", match: "**Strong Match.**", notes: "**Refinement:** This should be weighted by **Turn Count Reduction**. When you asked for a formula, the problem was solved immediately, indicating high value for rote facts *when they are numerical*." },
        { criteria: "**Test 2: Conceptual vs. Rote** (Application)", pattern: "You immediately engaged with **application drills** (Covered Call P&L, FX Swaps) and used *Dissonance* to challenge the logic.", match: "**Strong Match.**", notes: "**Refinement:** The AI should track the **\"Dissonance Trigger Count\"**—how many times the user asks \"why\" or challenges a simplistic premise. High triggers = high conceptual learner." },
        { criteria: "**Test 3: Structure Dissonance** (Comparison)", pattern: "Your requests were dominated by the need for **Comparative Tables** (e.g., Futures vs. Forwards).", match: "**Perfect Match.**", notes: "**Refinement:** This confirms **Relational Mapping**. The AI should measure **\"Request → Table Generation → No Follow-up\"** success rate. If generating a table solves the confusion immediately, this method is highly validated." },
        { criteria: "**Observation: Elicit Comparison** (Mapping)", pattern: "Your most frequent request was to **map conflicts** (\"What is the single fact that separates X from Y?\").", match: "**Perfect Match.**", notes: "This is the clearest signal of your **Structural Learning** need. Your brain needs to see the boundaries (the map) before accepting the interior concepts." },
        { criteria: "**Observation: Elicit \"Why\"** (Depth)", pattern: "You asked for the **rationale** behind non-obvious rules (e.g., \"Why does the floating rate market exist?\").", match: "**Perfect Match.**", notes: "This confirms that **Understanding Functional Necessity** is your key driver. The AI learns that *utility* is the final validator of a concept's truth." },
        { criteria: "**Observation: Efficiency**", pattern: "You asked to **remove filler** and were frustrated by the initial, verbose dumps of data.", match: "**Perfect Match.**", notes: "The AI must learn to prioritize **Facts/Formulas/Structure** over narrative for you, treating dense paragraph inputs as potential *structural flaws* that must be cleaned up." }
    ],
};

const agenticTheory = {
    title: "The Agentic Theory: Pattern Weight Meets Dissonance",
    description: "Our system operates by scanning all available information to determine the statistical likelihood and **structural necessity** of a fact. This is the irrefutable version of the logic threading that was observed in the case study.",
    table: {
        headers: ["AI Logic (Pattern Weight)", "Action in Our Sessions", "Goal"],
        rows: [
            {
                logic: "**A. Structural Necessity (Weight = 1.0)**",
                action: "Highlighting the **Obligation** rule for Options/Warrants.",
                goal: "Confirming the non-negotiable foundations (e.g., the market *must* collapse if the seller can refuse the put, so the rule is absolute)."
            },
            {
                logic: "**B. Consequence Weighting**",
                action: "Highlighting FX Risk as a \"double whammy\" danger.",
                goal: "Confirming that the most significant risk (the one with the highest negative weight) is the one that matters."
            }
        ]
    }
};

const keyDefinitions = {
    title: "Key Definitions: From ML Concepts to Our Framework",
    description: "To ensure clarity for our GTM specialists and partners, this section distinguishes between standard machine learning concepts and our proprietary terminology.",
    definitions: [
        {
            term: "Pattern Weighting (Standard ML)",
            definition: "The fundamental process in neural networks where connections between neurons are assigned numerical weights. The network 'learns' by adjusting these weights to recognize patterns in data.",
            type: "Industry Standard"
        },
        {
            term: "Structural Necessity (Our Application)",
            definition: "Our conceptual label for the **score** our agentic model assigns to a rule's logical irrefutability. A high score signifies a foundational, non-negotiable principle (e.g., the 'Obligation' rule in a futures contract) that must be mastered.",
            type: "Proprietary Application"
        },
        {
            term: "Consequence Weighting (Our Application)",
            definition: "Our conceptual label for the **score** our model assigns to the financial or logical impact of a concept or risk. It allows the AI to prioritize teaching concepts that carry the most significant negative consequences if misunderstood (e.g., unlimited loss in a short call option).",
            type: "Proprietary Application"
        },
        {
            term: "Dissonance (Our Metric)",
            definition: "Our proprietary, quantifiable metric for unresolved complexity in a learning system. We calculate it from behavioral signals like hesitation (Time-to-Answer) and self-doubt (Answer Change Frequency). It is the primary signal that triggers an AI intervention.",
            type: "Proprietary Metric"
        }
    ]
};

const universalDissonance = {
    title: "Dissonance as a Universal Metric",
    description: "The EXAMULATOR framework is built on a universal principle: **Dissonance is the universal signal of unresolved complexity.** In every system—whether human cognition, classical computation, or quantum mechanics—the measurement of dissonance is the measurement of the cost required to maintain structural integrity and coherence.",
    systems: [
        { title: "The Human/Cognitive System (The PLP)", source: "Internal conceptual conflict (e.g., CSHL vs. ElderShield).", metric: "High **Friction Score (Fs)** due to high **Answer Change Frequency (ACF)**.", goal: "The RL Agent's action must resolve the *conceptual* ambiguity." },
        { title: "The Computational System (NP-Hard Engine)", source: "Algorithmic failure (e.g., a specific heuristic gets stuck in a local optimum).", metric: "High **Friction Score (Fs)** due to high CPU Cycles/Iteration Count before failure.", goal: "The engine's action must resolve the *structural* ambiguity, leading to better problem classification." },
        { title: "The Human-AI System (The PCM)", source: "Contextual gaps and ambiguity between the human's intent and the AI's interpretation.", metric: "A high **AI Dissonance Score (DAI)**, measured by Prediction Entropy and Classification Jitter.", goal: "Create a Portable Collaboration Model (PCM) that minimizes AI Dissonance by learning the human's unique patterns." }
    ]
};

const dissonanceAlgorithm = {
    title: 'Core Dissonance Learning Mechanism',
    description: 'This is the recalibrated algorithm for case studies, designed to trigger specific AI interventions when high cognitive dissonance is detected at critical decision points.',
    steps: [
        {
            title: '1. Core State Trigger: High Friction at a Decision Point',
            content: 'The algorithm activates when the learner\'s **Friction Score (Fs)** surpasses a set threshold while they are at a **Decision Point Tag (DPT)** within a case study. This indicates significant struggle.',
        },
        {
            title: '2. Inputs: Quantifying Dissonance',
            content: 'The Friction Score is calculated primarily from two raw inputs: **Answer Change Frequency (ACF)**, which measures doubt, and **Time-to-Answer (TTA)**, which measures cognitive latency.',
        },
        {
            title: '3. Action: AI-Powered Interventions',
            content: 'Based on the context of the dissonance, the RL Agent issues a targeted command:',
            subPoints: [
                '**`INITIATE_SCENARIO_DISTINCTION_DRILL`**: Triggered by a high Conceptual Distance Score (CDS) between two conflicting decision points. The AI presents a side-by-side comparison of the confusing facts.',
                '**`INITIATE_DECISION_TREE_REPLAY`**: Triggered by high friction on a single decision point. The AI presents a simplified replay of the logical path for that specific decision.'
            ]
        }
    ]
}

const plpSchema = `
export interface PLPOutputProfile {
    profileId: string;
    learner_token: string;
    last_validated_utc: string;
    final_q_matrix_summary_id: string;
    validated_conceptual_distance_map: { [key: string]: number };
    validated_interventions: {
        concept_id: string;
        optimal_intervention: ActionType;
        effectiveness_score: number;
    }[];
    cognitive_biases: {
        bias_type: 'ADHD_Focus_Drop' | 'Confirmation_Bias' | 'Overconfidence';
        intervention_strategy: string;
    }[];
    validated_acceleration_rate: number;
    recommended_study_cadence_hours: number;
}
`;

const actionVectorSchema = `
export type ActionType = 
    | 'SHOW_CONCEPT_CARD'
    | 'GENERATE_AI_QUESTION'
    | 'INITIATE_CONFLICT_QUIZ'
    | 'TRIGGER_BEHAVIORAL_SCAFFOLDING'
    | 'RECOMMEND_BREAK';

export interface ActionVector {
    event_id: string;
    content_target_id: string;
    action_type: ActionType;
    action_payload: any; // Simplified for display
    confidence_score: number;
}
`;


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
            This is not EdTech. This is a system that learns how people learn, designed to model and optimize the path to mastery for any subject.
        </p>
      </header>

      <div className="max-w-5xl mx-auto space-y-16">
        
        <Card className="bg-primary/5 border-primary/20">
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

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-3">
                    <User className="h-7 w-7 text-primary" />
                    Case Study Proof: The Founder's PLP
                </CardTitle>
                 <CardDescription>
                    This is the validated output from our ML pipeline for the CMFAS case study—the empirical proof of a 3.1x learning acceleration.
                </CardDescription>
            </CardHeader>
             <CardContent>
                 <Card className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white border-primary shadow-2xl overflow-hidden">
                    <CardHeader className="p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="font-headline text-2xl text-amber-400">Personalized Learning Profile (PLP)</CardTitle>
                                <CardDescription className="text-gray-400 font-mono text-sm mt-1">{plmData.learner_token}</CardDescription>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-400">Last Validated (UTC)</p>
                                <p className="font-mono text-xs">{plmData.last_validated_utc}</p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
                            <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                                <p className="text-sm text-gray-300 uppercase tracking-wider font-semibold">Validated Acceleration</p>
                                <p className="text-4xl font-bold text-white mt-1">{plmData.validated_acceleration_rate}x</p>
                                <p className="text-xs text-gray-400">vs. Industry Baseline</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                                <p className="text-sm text-gray-300 uppercase tracking-wider font-semibold">Recommended Cadence</p>
                                <p className="text-4xl font-bold text-white mt-1">{plmData.recommended_study_cadence_hours} <span className="text-2xl">hrs</span></p>
                                <p className="text-xs text-gray-400">Between Sessions</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-headline text-lg font-semibold text-gray-300 mb-3 flex items-center gap-2"><BrainCircuit className="h-5 w-5 text-cyan-400"/> Primary Cognitive Profile</h4>
                            <div className="space-y-3 text-sm">
                                {(plmData.cognitive_biases as {bias_type: string, intervention_strategy: string}[]).map(bias => (
                                    <div key={bias.bias_type} className="p-4 bg-white/5 rounded-lg border border-white/10">
                                        <p className="font-semibold text-cyan-300 font-mono">{bias.bias_type}</p>
                                        <p className="text-gray-400 mt-1">{bias.intervention_strategy}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
             </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-3">
                    <Microscope className="h-7 w-7 text-blue-600" />
                    {enginePhases.title}
                </CardTitle>
                <CardDescription>{enginePhases.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {enginePhases.steps.map(step => (
                        <div key={step.title} className="p-4 bg-muted/50 rounded-lg">
                            <step.icon className="h-6 w-6 text-primary mb-2" />
                            <h4 className="font-semibold text-foreground">{step.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{step.detail}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                 <CardTitle className="font-headline text-2xl flex items-center gap-3">
                    <CheckCircle className="h-7 w-7 text-green-600" />
                    {agenticValidation.title}
                </CardTitle>
                <CardDescription>{agenticValidation.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <Table>
                    <TableHeader>
                        <TableRow>
                            {agenticValidation.headers.map(header => <TableHead key={header}>{header}</TableHead>)}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {agenticValidation.rows.map((row: any, rIndex: number) => (
                            <TableRow key={rIndex}>
                                <TableCell dangerouslySetInnerHTML={{ __html: row.criteria }} />
                                <TableCell dangerouslySetInnerHTML={{ __html: row.pattern }} />
                                <TableCell dangerouslySetInnerHTML={{ __html: row.match }} />
                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: row.notes }} />
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-3">
                    <Lightbulb className="h-7 w-7 text-yellow-500" />
                    {agenticTheory.title}
                </CardTitle>
                 <CardDescription>
                    {agenticTheory.description}
                </CardDescription>
            </CardHeader>
             <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            {agenticTheory.table.headers.map(header => <TableHead key={header}>{header}</TableHead>)}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {agenticTheory.table.rows.map((row, rIndex) => (
                            <TableRow key={rIndex}>
                                <TableCell dangerouslySetInnerHTML={{ __html: row.logic }} />
                                <TableCell dangerouslySetInnerHTML={{ __html: row.action }} />
                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: row.goal }} />
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
             </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-3">
                    <Book className="h-7 w-7 text-primary" />
                    {keyDefinitions.title}
                </CardTitle>
                 <CardDescription>
                    {keyDefinitions.description}
                </CardDescription>
            </CardHeader>
             <CardContent className="space-y-4">
                {keyDefinitions.definitions.map((def, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                            <h4 className="font-headline font-semibold">{def.term}</h4>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${def.type === 'Industry Standard' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>{def.type}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{def.definition}</p>
                    </div>
                ))}
             </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Lightbulb className="h-6 w-6 text-yellow-500" /> {universalDissonance.title}</CardTitle>
                <CardDescription dangerouslySetInnerHTML={{ __html: universalDissonance.description }} />
            </CardHeader>
            <CardContent className="space-y-4">
                {universalDissonance.systems.map((system, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                        <h4 className="font-headline font-semibold">{system.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1"><strong className="text-foreground">Source:</strong> {system.source}</p>
                        <p className="text-sm text-muted-foreground mt-1"><strong className="text-foreground">Metric:</strong> <span dangerouslySetInnerHTML={{ __html: system.metric }} /></p>
                        <p className="text-sm text-muted-foreground mt-1"><strong className="text-foreground">Goal:</strong> <span dangerouslySetInnerHTML={{ __html: system.goal }} /></p>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>{dissonanceAlgorithm.title}</CardTitle>
                <CardDescription>
                    {dissonanceAlgorithm.description}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {dissonanceAlgorithm.steps.map((step, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                        <h4 className="font-headline font-semibold" dangerouslySetInnerHTML={{ __html: step.title.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                        <p className="text-sm text-muted-foreground mt-1" dangerouslySetInnerHTML={{ __html: step.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}/>
                        {step.subPoints && (
                             <ul className="list-disc pl-5 mt-2 space-y-2">
                                {step.subPoints.map((sub, sIndex) => (
                                    <li key={sIndex} className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: sub.replace(/`([^`]+)`/g, '<code class="bg-muted text-foreground font-mono p-1 rounded-sm text-xs">$1</code>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Data Structure Definitions</CardTitle>
                <CardDescription>
                    The core TypeScript interfaces that define our data pipeline.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-headline text-lg font-semibold mb-2">PLP Output Profile</h3>
                    <pre className="bg-gray-900 text-white p-4 rounded-md text-xs overflow-x-auto"><code>{plpSchema}</code></pre>
                </div>
                 <div>
                    <h3 className="font-headline text-lg font-semibold mb-2">Action Vector</h3>
                    <pre className="bg-gray-900 text-white p-4 rounded-md text-xs overflow-x-auto"><code>{actionVectorSchema}</code></pre>
                </div>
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
