
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, DollarSign, Repeat, TrendingDown, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";

const features = [
    "Full access to all mock exams (RES5, M9, M9A, HI)",
    "Complete library of all study cards and reference guides",
    "Unlimited AI-powered adaptive quizzes to pinpoint your exact weak topics—an industry first.",
    "Fully mobile-friendly to study on your personal devices during your commute, not just on a work computer."
];

const stats = [
    {
        icon: TrendingDown,
        title: "High Failure Rates",
        description: "Many professional exams have high failure rates on the first attempt, leading to costly delays in your career."
    },
    {
        icon: Repeat,
        title: "Costly Retakes",
        description: "The fee to retake just one exam like the RES5 can be over S$200, not including the cost of your time."
    },
    {
        icon: DollarSign,
        title: "Invest in Success",
        description: "Our one-time fee is a small investment to ensure you pass on your first try, saving you time and money."
    }
]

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
                    
                    <div className="border-t pt-6">
                        <h3 className="font-headline text-lg font-semibold mb-4 text-center flex items-center justify-center gap-2">
                            <Zap className="h-6 w-6 text-yellow-500" />
                            Go Beyond Mock Papers
                        </h3>
                        <div className="text-center bg-muted/50 p-4 rounded-lg">
                           <p className="text-sm text-muted-foreground">
                                Traditional mock papers are often just rehashed official content. They don't prepare you for the 30% of wildcard questions that cause people to fail, and they don't provide instant feedback.
                           </p>
                           <p className="text-sm text-foreground font-semibold mt-2">
                                In learning science, this is known as preventing **error reinforcement**. Learning an answer incorrectly without immediate correction is like writing corrupted data to a drive—it's harder to unlearn. Our system gives you instant, detailed explanations for every option, ensuring you learn correctly the first time. It's about raising the bar for true understanding, speed, and long-term retention.
                           </p>
                        </div>
                    </div>


                    <div className="border-t pt-6">
                        <h3 className="font-headline text-lg font-semibold mb-4 text-center">Stop Wasting Time & Money</h3>
                        <div className="grid grid-cols-1 gap-4 text-center">
                            {stats.map((stat, index) => (
                                <div key={index} className="p-4 bg-muted/50 rounded-lg">
                                    <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                                    <h4 className="font-semibold text-foreground">{stat.title}</h4>
                                    <p className="text-sm text-muted-foreground">{stat.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-center pt-4">
                        <p className="text-4xl font-bold font-headline tracking-tight">S$99</p>
                        <p className="text-muted-foreground text-sm">One-time payment for full lifetime access</p>
                    </div>

                    <div className="border-t pt-6 text-center">
                        <h3 className="font-headline text-lg font-semibold mb-2">How to Join</h3>
                        <div className="p-4 bg-primary/10 rounded-lg text-sm text-left">
                            <p>1. Pay <strong className="text-primary">S$99</strong> via PayNow to UEN:</p>
                            <p className="font-mono bg-background p-2 my-2 rounded text-center text-lg">T24LL0209G</p>
                            <p>2. **Crucially**, in the payment reference/comment field, enter the email address you will use to create your account.</p>
                            <p className="mt-2">3. After payment, click the button below to create your account. Your access will be manually verified and granted within 12 hours.</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-8">
                    <Link href="/signup" passHref className="w-full">
                        <Button size="lg" className="w-full text-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
                           Create Account & Get Started <ArrowRight className="ml-2 h-5 w-5"/>
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </main>
    );
}
