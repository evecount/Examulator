
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const features = [
    "Full access to all mock exams (RES5, M9, M9A, HI)",
    "Complete library of all study cards and reference guides",
    "Unlimited AI-powered adaptive quizzes",
    "Dynamic AI tracking to pinpoint your exact weak topics—an industry first.",
    "Fully mobile-friendly to study on your personal devices during your commute or right before the test.",
    "Proven methodology to pass in under 30 days"
];

export default function JoinPage() {
    return (
        <main className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <Card className="w-full max-w-lg shadow-2xl border-primary/20">
                <CardHeader className="text-center p-8">
                    <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
                        Unlock Your Potential
                    </h1>
                    <CardDescription className="text-lg mt-2">
                        Get instant access to the complete EXAMULATOR system.
                    </CardDescription>
                </CardHeader>
                <CardContent className="px-8 space-y-6">
                    <div>
                        <h3 className="font-headline text-lg font-semibold mb-4">What You Get:</h3>
                        <ul className="space-y-3">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-start">
                                    <Check className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-muted-foreground">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="text-center pt-4">
                        <p className="text-4xl font-bold font-headline tracking-tight">S$99</p>
                        <p className="text-muted-foreground text-sm">One-time payment for full access</p>
                    </div>
                </CardContent>
                <CardFooter className="p-8">
                    <Link href="/" passHref className="w-full">
                        <Button size="lg" className="w-full text-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
                            Get Instant Access Now
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </main>
    );
}
