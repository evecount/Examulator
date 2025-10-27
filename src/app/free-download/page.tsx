
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore } from '@/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Download, Mail, PartyPopper } from "lucide-react";
import Link from "next/link";

export default function FreeDownloadPage() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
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
                    source: 'RES5 Free Download',
                    uid: user.uid,
                    isAnonymous: user.isAnonymous,
                    createdAt: serverTimestamp(),
                }, { merge: true });

                setSubmitted(true);
                 toast({
                    title: 'Success!',
                    description: 'Your download is on its way (not really, this is a demo).',
                });

            } catch (error) {
                console.error("Error saving lead:", error);
                 toast({
                    variant: 'destructive',
                    title: 'Submission failed',
                    description: 'Could not save your email. Please try again.',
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

    return (
        <main className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <Card className="w-full max-w-lg shadow-2xl border-amber-500/20">
                <CardHeader className="text-center p-8">
                    <Download className="mx-auto h-12 w-12 text-amber-600" />
                    <CardTitle className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900 mt-4">
                        Get the RES5 Numerical List
                    </CardTitle>
                    <CardDescription className="text-lg mt-2">
                        Enter your email to get our "dynamite" list of rote-learning numbers for the RES5 exam. A must-have study aid!
                    </CardDescription>
                </CardHeader>

                {submitted ? (
                     <CardContent className="px-8 pb-8 text-center">
                        <PartyPopper className="mx-auto h-12 w-12 text-green-500 mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900">Thank You!</h3>
                        <p className="text-muted-foreground mt-2">
                            We've "sent" the download link to your email. Check your inbox! You'll also be notified about future workshops and free content.
                        </p>
                        <Link href="/" passHref className="mt-6 inline-block">
                             <Button>Back to Home</Button>
                        </Link>
                    </CardContent>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <CardContent className="px-8 space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-base">Your Email Address</Label>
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
                        <CardFooter className="p-8 justify-center">
                            <Link href="/" passHref>
                                <Button variant="link">No thanks, return to home</Button>
                            </Link>
                        </CardFooter>
                    </form>
                )}
            </Card>
        </main>
    );
}
