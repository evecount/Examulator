
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, BookOpen, Brain, Download, FileText, Gift, Lightbulb, Mail } from 'lucide-react';
import Link from 'next/link';
import { getExamData } from '@/lib/exams';
import QuestionCard from '@/components/question-card';
import type { QuestionWithAnswer } from '@/lib/types';
import { useRouter } from 'next/navigation';

const totalSteps = 5;

const goals = [
    "Pass my financial exams as fast as possible.",
    "Change careers into the financial advisory industry.",
    "Deepen my technical knowledge for my current role.",
    "Explore how AI can improve my study habits."
];

const exams = [
    { id: 'res5', name: 'RES5' },
    { id: 'm9a', name: 'M9A' },
    { id: 'm9', name: 'M9' },
    { id: 'hi', name: 'HI' },
];

const timelines = [
    "My exam is in less than 1 month.",
    "I have 1-3 months to prepare.",
    "I'm just starting to plan my study schedule.",
    "I'm exploring options and don't have a deadline."
];

export default function SurveyPage() {
    const [step, setStep] = useState(1);
    const [goal, setGoal] = useState('');
    const [exam, setExam] = useState('');
    const [timeline, setTimeline] = useState('');
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');

    const router = useRouter();

    const { questionSets } = getExamData(exam);
    const previewQuestions: QuestionWithAnswer[] = exam && questionSets ? Object.values(questionSets).flat().slice(0, 6) : [];
    const [answers, setAnswers] = useState<Record<number, { selected: string, isCorrect: boolean }>>({});

    const handleNext = () => setStep(s => Math.min(s + 1, totalSteps));
    
    // TODO: Implement email capture and delivery logic
    const handleDownload = () => {
        if (name && email) {
            console.log('Capturing lead:', { name, email });
            // For now, just proceed to the next step.
            // In a real app, this would trigger a download or email.
            handleNext();
        } else {
            alert('Please enter your name and email to continue.');
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1: // Goal Selection
                return (
                    <CardContent className="space-y-4">
                        <p className="font-semibold text-lg">What is your primary goal?</p>
                        <RadioGroup value={goal} onValueChange={setGoal}>
                            {goals.map((g, i) => (
                                <Label key={i} className="flex items-center space-x-3 p-4 border rounded-md hover:bg-muted cursor-pointer has-[:checked]:bg-primary/10 has-[:checked]:border-primary">
                                    <RadioGroupItem value={g} id={`goal-${i}`} />
                                    <span>{g}</span>
                                </Label>
                            ))}
                        </RadioGroup>
                        <Button onClick={handleNext} disabled={!goal} className="w-full mt-4">Next <ArrowRight className="ml-2" /></Button>
                    </CardContent>
                );

            case 2: // Exam Selection
                 return (
                    <CardContent className="space-y-4">
                        <p className="font-semibold text-lg">Which exam are you preparing for?</p>
                        <RadioGroup value={exam} onValueChange={setExam}>
                            {exams.map((e) => (
                                <Label key={e.id} className="flex items-center space-x-3 p-4 border rounded-md hover:bg-muted cursor-pointer has-[:checked]:bg-primary/10 has-[:checked]:border-primary">
                                    <RadioGroupItem value={e.id} id={`exam-${e.id}`} />
                                    <span>{e.name}</span>
                                </Label>
                            ))}
                        </RadioGroup>
                        <Button onClick={handleNext} disabled={!exam} className="w-full mt-4">Next <ArrowRight className="ml-2" /></Button>
                    </CardContent>
                );

            case 3: // Lead Magnet
                return (
                    <CardContent className="text-center">
                        <Gift className="mx-auto h-12 w-12 text-primary mb-4" />
                        <h3 className="font-headline text-2xl font-bold">Get a FREE Rote-Learning Cheatsheet!</h3>
                        <p className="text-muted-foreground mt-2 mb-6">Enter your email to get the definitive list of all mandatory numbers, timeframes, and rules you MUST memorize for the RES5 exam.</p>
                        <div className="space-y-4 text-left">
                            <Input placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} />
                            <Input type="email" placeholder="Your Email Address" value={email} onChange={e => setEmail(e.target.value)} />
                        </div>
                        <Button onClick={handleDownload} className="w-full mt-6" size="lg">
                            <Download className="mr-2" /> Download Now & Continue
                        </Button>
                    </CardContent>
                );

            case 4: // Interactive Preview
                return (
                    <CardContent>
                        <h3 className="font-headline text-2xl font-bold text-center mb-2">See It In Action</h3>
                        <p className="text-muted-foreground text-center mb-6">Answer a few questions to get a feel for the system.</p>
                        <div className="space-y-6">
                            {previewQuestions.map(q => (
                                <QuestionCard 
                                    key={q.id}
                                    question={q}
                                    onAnswered={(selected, isCorrect) => setAnswers(prev => ({...prev, [q.id]: { selected, isCorrect }}))}
                                    userAnswer={answers[q.id]?.selected}
                                    textbookContent={""}
                                />
                            ))}
                        </div>
                         <Button onClick={handleNext} disabled={Object.keys(answers).length < previewQuestions.length} className="w-full mt-8">
                            See Your AI Analysis <ArrowRight className="ml-2" />
                        </Button>
                    </CardContent>
                );

            case 5: // AI Showcase & Paywall
                return (
                    <CardContent className="text-center">
                        <Brain className="mx-auto h-12 w-12 text-primary mb-4" />
                        <h3 className="font-headline text-2xl font-bold">The Magic is in the Method</h3>
                         <p className="text-muted-foreground mt-2 mb-6 max-w-md mx-auto">Based on your answers, our AI notes your weak spots. The full version creates unlimited, personalized quizzes that target these gaps until they become strengths.</p>
                        <Card className="text-left p-4 bg-muted/50 mb-6">
                            <h4 className="font-semibold flex items-center"><Lightbulb className="text-yellow-400 mr-2" /> The Raison D'être: Dynamic Learning</h4>
                            <p className="text-sm text-muted-foreground mt-2">
                                Static, predictable questions allow users to memorize patterns instead of mastering concepts. Making them dynamic is a huge step up for candidates who aim for excellence in accuracy and retention. This is why our system shuffles both questions and answers every time.
                            </p>
                        </Card>
                        <Button onClick={() => router.push('/join')} className="w-full mt-4" size="lg">
                            Unlock Full Access Now <ArrowRight className="ml-2" />
                        </Button>
                    </CardContent>
                );
        }
    };

    return (
        <main className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <Card className="w-full max-w-2xl shadow-xl">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="font-headline text-2xl">Start Your Journey</CardTitle>
                        <Link href="/" className="text-sm text-muted-foreground hover:text-primary">Exit</Link>
                    </div>
                    <CardDescription>Just a few questions to personalize your experience.</CardDescription>
                    <Progress value={(step / totalSteps) * 100} className="mt-4" />
                </CardHeader>
                {renderStep()}
            </Card>
        </main>
    );
}
