
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore } from '@/firebase';
import { doc, setDoc, serverTimestamp, collection } from 'firebase/firestore';
import { Download, Mail, PartyPopper, ArrowLeft, Briefcase, BookDashed } from "lucide-react";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';

type Step = 'context' | 'persona' | 'email' | 'submitted';

export default function FreeDownloadPage() {
    const [step, setStep] = useState<Step>('context');
    const [exam, setExam] = useState('');
    const [attempts, setAttempts] = useState('');
    const [role, setRole] = useState('');
    const [struggle, setStruggle] = useState('');
    const [email, setEmail] = useState('');

    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            toast({
                variant: 'destructive',
                title: 'Email required',
                description: 'Please enter your email address.',
            });
            return;
        }

        if (user && firestore) {
             try {
                const leadRef = doc(collection(firestore, 'leads'), email);
                await setDoc(leadRef, {
                    email: email,
                    exam: exam,
                    attempts: attempts,
                    role: role,
                    struggle: struggle,
                    source: 'RES5 Free Download',
                    uid: user.uid,
                    isAnonymous: user.isAnonymous,
                    createdAt: serverTimestamp(),
                }, { merge: true });

                setStep('submitted');
                 toast({
                    title: 'Success!',
                    description: 'Your download is on its way (not really, this is a demo).',
                });

            } catch (error) {
                console.error("Error saving lead:", error);
                 toast({
                    variant: 'destructive',
                    title: 'Submission failed',
                    description: 'Could not save your information. Please try again.',
                });
            }
        } else {
             toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not connect to the database. Please try again later.',
            });
        }
    };
    
    const progressValue = step === 'context' ? 25 : step === 'persona' ? 50 : step === 'email' ? 75 : 100;

    const renderStep = () => {
        switch(step) {
            case 'context':
                return (
                    <CardContent className="px-8 space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="exam" className="text-base">Which exam are you preparing for?</Label>
                            <Select onValueChange={setExam} value={exam}>
                                <SelectTrigger id="exam" className="h-12 text-base">
                                    <SelectValue placeholder="Select an exam..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="res5">RES5</SelectItem>
                                    <SelectItem value="m9a">M9A</SelectItem>
                                    <SelectItem value="m9">M9</SelectItem>
                                    <SelectItem value="hi">HI</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-3">
                            <Label className="text-base">How many times have you attempted it?</Label>
                            <RadioGroup onValueChange={setAttempts} value={attempts} className="grid grid-cols-3 gap-4">
                                <div>
                                    <RadioGroupItem value="0" id="r1" className="peer sr-only" />
                                    <Label htmlFor="r1" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        First time
                                    </Label>
                                </div>
                                <div>
                                    <RadioGroupItem value="1" id="r2" className="peer sr-only" />
                                    <Label htmlFor="r2" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        Once
                                    </Label>
                                </div>
                                <div>
                                    <RadioGroupItem value="2+" id="r3" className="peer sr-only" />
                                    <Label htmlFor="r3" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        2+ times
                                    </Label>
                                </div>
                            </RadioGroup>
                        </div>
                        <Button size="lg" className="w-full text-lg" onClick={() => setStep('persona')} disabled={!exam || !attempts}>
                            Next
                        </Button>
                    </CardContent>
                );
            case 'persona':
                return (
                     <CardContent className="px-8 space-y-6">
                        <Button variant="ghost" onClick={() => setStep('context')} className="mb-2 -ml-4">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back
                        </Button>
                         <div className="space-y-2">
                             <Label htmlFor="role" className="text-base flex items-center gap-2"><Briefcase className="h-5 w-5 text-muted-foreground"/>Which of these best describes you?</Label>
                             <Select onValueChange={setRole} value={role}>
                                 <SelectTrigger id="role" className="h-12 text-base">
                                     <SelectValue placeholder="Select your current role..." />
                                 </SelectTrigger>
                                 <SelectContent>
                                     <SelectItem value="student">Student / Fresh Graduate</SelectItem>
                                     <SelectItem value="career_switcher">Career Switcher</SelectItem>
                                     <SelectItem value="existing_agent">Existing Agent / Professional</SelectItem>
                                     <SelectItem value="other">Other</SelectItem>
                                 </SelectContent>
                             </Select>
                         </div>
                         <div className="space-y-3">
                             <Label className="text-base flex items-center gap-2"><BookDashed className="h-5 w-5 text-muted-foreground"/>What's your biggest challenge when studying?</Label>
                             <RadioGroup onValueChange={setStruggle} value={struggle} className="grid grid-cols-2 gap-4">
                                 <RadioGroupItem value="memorization" id="s1" className="peer sr-only" />
                                 <Label htmlFor="s1" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                     Memorizing facts
                                 </Label>
                                 <RadioGroupItem value="concepts" id="s2" className="peer sr-only" />
                                 <Label htmlFor="s2" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                     Understanding concepts
                                 </Label>
                                 <RadioGroupItem value="application" id="s3" className="peer sr-only" />
                                 <Label htmlFor="s3" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                     Applying to questions
                                 </Label>
                                  <RadioGroupItem value="discipline" id="s4" className="peer sr-only" />
                                 <Label htmlFor="s4" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                     Staying disciplined
                                 </Label>
                             </RadioGroup>
                         </div>
                         <Button size="lg" className="w-full text-lg" onClick={() => setStep('email')} disabled={!role || !struggle}>
                             Next
                         </Button>
                     </CardContent>
                );
            case 'email':
                return (
                     <form onSubmit={handleSubmit}>
                        <CardContent className="px-8 space-y-4">
                             <Button variant="ghost" onClick={() => setStep('persona')} className="mb-4 -ml-4">
                                <ArrowLeft className="mr-2 h-4 w-4" /> Back
                             </Button>
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-base">Your Email Address</Label>
                                <p className="text-sm text-muted-foreground">Just one last step to get your free download.</p>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="your.email@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="h-12 text-base"
                                />
                            </div>
                             <Button size="lg" className="w-full text-lg">
                                <Mail className="mr-2 h-5 w-5"/>
                                Get My Free Download
                            </Button>
                        </CardContent>
                    </form>
                );
            case 'submitted':
                 return (
                     <CardContent className="px-8 pb-8 text-center">
                        <PartyPopper className="mx-auto h-12 w-12 text-green-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900">Thank You!</h3>
                        <p className="text-muted-foreground mt-2">
                            We've "sent" the download link to your email. You'll also be notified about future workshops and free content.
                        </p>
                        <Link href="/" passHref className="mt-6 inline-block">
                             <Button>Back to Home</Button>
                        </Link>
                    </CardContent>
                );
        }
    }

    return (
        <main className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <Card className="w-full max-w-lg shadow-2xl border-amber-500/20">
                <CardHeader className="text-center p-8">
                    <Download className="mx-auto h-12 w-12 text-amber-600" />
                    <CardTitle className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900 mt-4">
                        Get the RES5 Numerical List
                    </CardTitle>
                    <CardDescription className="text-lg mt-2">
                        A must-have study aid. First, tell us a bit about yourself so we can help you better.
                    </CardDescription>
                     <Progress value={progressValue} className="mt-4" />
                </CardHeader>

                {renderStep()}

                <CardFooter className="p-8 justify-center">
                    <Link href="/" passHref>
                        <Button variant="link">No thanks, return to home</Button>
                    </Link>
                </CardFooter>
            </Card>
        </main>
    );
}

    