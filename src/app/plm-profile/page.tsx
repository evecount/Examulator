
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Zap, Shield, BrainCircuit, SlidersHorizontal, GitCompare, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import plmData from '@/lib/data/founder-plm-profile.json';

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

export default function PlmProfilePage() {

  return (
    <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50 min-h-screen">
      <header className="text-center mb-12 relative">
        <Link href="/" passHref className="absolute top-0 left-0">
          <Button variant="outline">
            <Home className="mr-2 h-4 w-4" /> Hub
          </Button>
        </Link>
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          Personalized Learning Profile (PLP)
        </h1>
        <p className="text-primary mt-2 text-lg">
          The Empirical Proof of Your Unique Human Cognitive Signature
        </p>
      </header>

      <div className="max-w-4xl mx-auto space-y-12">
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

                 <div>
                    <h4 className="font-headline text-lg font-semibold text-gray-300 mb-3 flex items-center gap-2"><GitCompare className="h-5 w-5 text-green-400"/> Mastered High-Dissonance Concepts</h4>
                     <Table>
                        <TableHeader>
                            <TableRow className="border-white/20">
                                <TableHead className="text-white/80">Conflicting Concept Pair (CTID)</TableHead>
                                <TableHead className="text-white/80 text-right">Final CDS Score</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {Object.entries(plmData.validated_conceptual_distance_map).map(([key, value]) => (
                                 <TableRow key={key} className="border-white/10">
                                    <TableCell className="font-mono text-sm">{key}</TableCell>
                                    <TableCell className="text-right font-mono text-green-300">{value}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                 <div>
                    <h4 className="font-headline text-lg font-semibold text-gray-300 mb-3 flex items-center gap-2"><Zap className="h-5 w-5 text-purple-400"/> Validated Optimal Interventions</h4>
                     <Table>
                        <TableHeader>
                            <TableRow className="border-white/20">
                                <TableHead className="text-white/80">Concept ID</TableHead>
                                <TableHead className="text-white/80">Optimal Action</TableHead>
                                <TableHead className="text-white/80 text-right">Effectiveness</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {(plmData.validated_interventions as {concept_id: string, optimal_intervention: string, effectiveness_score: number}[]).map(item => (
                                 <TableRow key={item.concept_id} className="border-white/10">
                                    <TableCell className="font-mono text-xs">{item.concept_id}</TableCell>
                                    <TableCell className="font-mono text-sm text-purple-300">{item.optimal_intervention}</TableCell>
                                    <TableCell className="text-right font-mono text-green-300">{item.effectiveness_score}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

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
                <CardTitle>What is a Personalized Learning Profile (PLP)?</CardTitle>
                <CardDescription>
                    The PLP is the empirical data asset that represents your unique Human Cognitive Signature. It is generated by our Personalized Learning Model (PLM) engine, which prioritizes your cognitive process over generic instruction delivery to accelerate mastery. It is a transferable asset that maps your unique path to mastering any subject.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Link href="/research" passHref>
                    <Button variant="secondary">
                        Learn More About Our Research <ArrowRight className="ml-2 h-4 w-4"/>
                    </Button>
                </Link>
            </CardContent>
        </Card>

      </div>
    </main>
  );
}
