

'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import { getExamData } from '@/lib/exams';
import QuestionCard from '@/components/question-card';
import type { QuestionWithAnswer } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUser, useFirestore } from '@/firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';

const hardQuestions: QuestionWithAnswer[] = [
    // RES5 Hard Question (Churning/Switching)
    (getExamData('res5').questionSets['boss-level'] || []).find(q => q.id === 113)!,
    // M9A Hard Question (Reverse Convertible Bond)
    (getExamData('m9a').questionSets['boss-level'] || []).find(q => q.id === 4)!,
    // M9 Hard Question (DB4 Mortality Charge)
    (getExamData('m9').questionSets['boss-level'] || []).find(q => q.id === 56)!,
    // HI Hard Question (Pro-ration calculation)
    (getExamData('hi').questionSets['boss-level'] || []).find(q => q.id === 7)!,
].filter(Boolean);


const selfReflectionQuestions = [
    {
        id: 'confidence',
        question: "On a scale of 1-5, how confident are you about passing your exam right now?",
        options: ["1 - Not confident at all", "2 - A little nervous", "3 - It's a coin-flip", "4 - Fairly confident", "5 - Very confident, just reviewing"],
    },
    {
        id: 'weakness',
        question: "What's your biggest weakness when studying for professional exams?",
        options: ["Memorizing rote facts and numbers", "Understanding complex concepts", "Applying knowledge to tricky questions", "Staying disciplined and motivated"],
    },
    {
        id: 'style',
        question: "Which best describes your primary study method so far?",
        options: ["Reading textbooks and notes", "Doing mock exam papers", "Watching video tutorials", "I haven't started studying seriously yet"],
    },
    {
        id: 'feedback',
        question: "How do you typically react when you get a question wrong?",
        options: ["I move on to the next question", "I check the right answer and memorize it", "I try to understand why my choice was wrong", "I get frustrated"],
    }
];

const goalQuestions = [
    {
        id: 'cost',
        question: "The fee to retake the RES5 exam is over S$200. What does the financial cost of failing mean to you?",
        options: ["It's a significant financial burden.", "It's an acceptable cost of the process.", "It's an annoying but manageable expense.", "I haven't thought about it."],
    },
    {
        id: 'time',
        question: "Besides the fee, failing means a 2-3 month delay in your career or qualification. What does this delay mean to you?",
        options: ["It's a major setback for my career goals.", "It would be very frustrating and demotivating.", "It's a delay I can afford to take.", "It's just part of the journey."],
    }
]

const surveyFlow = [
    { type: 'question', content: hardQuestions[0] },
    { type: 'info', title: 'The Truth About Why Candidates Fail', text: 'Standard mock papers use recycled, predictable questions. The real exam tests deep conceptual understanding with \'wildcard\' questions—that\'s why candidates feel prepared but still fail. Our AI starts by testing your understanding, not your memory.'},
    { type: 'question', content: selfReflectionQuestions[0] },
    { type: 'question', content: selfReflectionQuestions[1] },
    { type: 'info', title: 'The Science of Error Correction', text: 'When you answer a question incorrectly and don\'t get immediate feedback, your brain reinforces the wrong answer. It\'s like writing corrupted data to a drive. Our system gives you instant, detailed explanations for every option, ensuring you learn correctly—and quickly.'},
    { type: 'question', content: hardQuestions[1] },
    { type: 'question', content: hardQuestions[2] },
    { type: 'info', title: 'Dynamic Questions for Deeper Learning', text: 'Our system shuffles both questions and answers. This prevents pattern recognition and forces you to read, analyze, and truly understand the content, building the mental flexibility needed for the real exam.'},
    { type: 'question', content: selfReflectionQuestions[2] },
    { type: 'question', content: selfReflectionQuestions[3] },
    { type: 'question', content: hardQuestions[3] },
    { type: 'question', content: goalQuestions[0] },
    { type: 'question', content: goalQuestions[1] },
];

export default function DiagnosticAssessmentPage() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const router = useRouter();
    const { user, loading } = useUser();
    const firestore = useFirestore();

    const currentItem = surveyFlow[step];
    const totalSteps = surveyFlow.length;

    const handleAnswer = async (id: string | number, value: any, isCorrect?: boolean) => {
        const newAnswers = { ...answers, [id]: { value, isCorrect } };
        setAnswers(newAnswers);

        if (user && firestore) {
            try {
                // Use a consistent document ID, like the user's UID, to update their responses
                const responseRef = doc(collection(firestore, 'survey_responses'), user.uid);
                await setDoc(responseRef, {
                    uid: user.uid,
                    isAnonymous: user.isAnonymous,
                    responses: {
                        ...answers, // pass the previous state of answers
                        [id]: { value, isCorrect, timestamp: serverTimestamp() } // add the new answer
                    },
                    lastUpdated: serverTimestamp()
                }, { merge: true });
            } catch (error) {
                console.error("Error saving survey response:", error);
            }
        }

        // Auto-advance after a short delay
        setTimeout(() => {
            handleNext();
        }, isCorrect !== undefined ? 1500 : 200); // Longer delay for answered questions to read feedback
    };

    const handleNext = () => {
        if (step < totalSteps - 1) {
            setStep(s => s + 1);
        } else {
            // Finished the diagnostic, navigate to the next logical page
            router.push('/join');
        }
    };
    
    if (loading) {
        return (
            <main className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
                <p>Loading user state...</p>
            </main>
        )
    }

    // This handles cases where a hard question might be missing from the data
    if (!currentItem?.content) {
        if (step < totalSteps -1) {
            setStep(s => s + 1);
        } else {
            router.push('/join');
        }
        return (
             <main className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
                <p>Loading question...</p>
            </main>
        )
    }


    return (
        <main className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <Card className="w-full max-w-2xl shadow-xl transition-all">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="font-headline text-2xl">The Bias-Free AI Diagnostic</CardTitle>
                        <Link href="/methodology" className="text-sm text-muted-foreground hover:text-primary">Exit</Link>
                    </div>
                    <CardDescription>Your 10-Minute Assessment to Uncover Hidden Weaknesses.</CardDescription>
                    <Progress value={((step + 1) / totalSteps) * 100} className="mt-4" />
                </CardHeader>

                <CardContent className="min-h-[300px] flex flex-col justify-center">
                    {currentItem.type === 'question' && 'options' in currentItem.content && (
                         <div className="space-y-4 animate-in fade-in duration-500">
                            <p className="font-semibold text-lg">{currentItem.content.question}</p>
                            <RadioGroup onValueChange={(value) => handleAnswer(currentItem.content.id, value)}>
                                {currentItem.content.options.map((opt: string, i: number) => (
                                    <Label key={i} className={cn(
                                        "flex items-center space-x-3 p-4 border rounded-md hover:bg-muted cursor-pointer transition-colors",
                                        answers[currentItem.content.id]?.value === opt && "bg-primary/10 border-primary"
                                    )}>
                                        <RadioGroupItem value={opt} id={`opt-${i}`} />
                                        <span>{opt}</span>
                                    </Label>
                                ))}
                            </RadioGroup>
                        </div>
                    )}

                    {currentItem.type === 'question' && 'questionText' in currentItem.content && (
                         <div className="animate-in fade-in duration-500">
                           <QuestionCard 
                                question={currentItem.content as QuestionWithAnswer}
                                onAnswered={(selected, isCorrect) => handleAnswer(currentItem.content.id, selected, isCorrect)}
                                userAnswer={answers[currentItem.content.id]?.value}
                                textbookContent="" 
                           />
                         </div>
                    )}
                    
                    {currentItem.type === 'info' && (
                        <div className="text-center p-4 animate-in fade-in duration-500">
                            <Lightbulb className="mx-auto h-12 w-12 text-yellow-400 mb-4" />
                            <h3 className="font-headline text-2xl font-bold">{currentItem.title}</h3>
                            <p className="text-muted-foreground mt-2 max-w-lg mx-auto">{currentItem.text}</p>
                            <Button onClick={handleNext} className="mt-6">Continue <ArrowRight className="ml-2" /></Button>
                        </div>
                    )}
                </CardContent>

                 {step === totalSteps -1 && (
                     <CardFooter>
                         <Button onClick={handleNext} className="w-full" size="lg">
                            See Your Solution <ArrowRight className="ml-2" />
                         </Button>
                     </CardFooter>
                 )}
            </Card>
        </main>
    );
}
