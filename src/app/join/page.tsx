
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, CreditCard, Repeat, TrendingDown, ArrowRight, Building, ShieldCheck, HelpCircle } from "lucide-react";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const features = [
    "Full access to all mock exams (RES5, M9, M9A, HI)",
    "Complete library of all study cards and reference guides",
    "Unlimited AI-powered adaptive quizzes that generate endless questions—unlike competitors' static 200-question banks—and dynamically readjust to pinpoint your exact weak topics.",
    "Fully mobile-friendly to study on your personal devices during your commute, not just on a work computer."
];

const faqItems = [
    {
        question: "What does the 'Pass Guarantee' mean?",
        answer: "It's our commitment to your success. If you complete our 27-day challenge—which involves finishing all mock exams and adaptive quizzes—and you still do not pass your official CFMAS exam, we will provide a 100% no-questions-asked refund of your purchase."
    },
    {
        question: "Is this a one-time payment or a subscription?",
        answer: "This is a one-time payment for lifetime access. You pay once and get access to all current and future materials for the RES5, M9, M9A, and HI exams forever. No subscriptions, no hidden fees."
    },
    {
        question: "How is this different from just reading the textbook or using other mock exams?",
        answer: "Textbooks provide information, but our system teaches you how to *think* and *apply* that information under pressure. Unlike static mock exams that use predictable, finite question banks, our AI generates dynamic 'wildcard' questions that test deep conceptual understanding. More importantly, it knows which questions you struggle with and dynamically readjusts to focus on your weak areas, creating a personalized and far more effective learning experience."
    },
    {
        question: "Can I use this for my entire agency or team?",
        answer: "Yes. We offer corporate packages for agencies and financial institutions. Please use the 'PayNow for Corporate' tab for manual payment instructions, or contact us directly via LinkedIn for bespoke solutions and volume pricing."
    }
]

export default function JoinPage() {
    return (
        <main className="flex items-center justify-center min-h-screen bg-gray-50 p-4 py-12">
            <Card className="w-full max-w-lg shadow-2xl border-primary/20">
                <CardHeader className="text-center p-8">
                    <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
                        Get Lifetime Access
                    </h1>
                    <CardDescription className="text-lg mt-2">
                        One-time payment for the complete EXAMULATOR system.
                    </CardDescription>
                </CardHeader>
                <CardContent className="px-8 space-y-6">
                    <div>
                        <h3 className="font-headline text-lg font-semibold mb-4">What You Get:</h3>
                        <ul className="space-y-3 mb-6">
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
                        <p className="text-muted-foreground text-sm">One-time payment for full lifetime access</p>
                    </div>
                    
                    <Card className="bg-green-50 border-green-200 text-green-900 p-4">
                        <CardHeader className="p-2 flex-row items-center gap-3">
                           <ShieldCheck className="h-8 w-8 text-green-600"/>
                            <CardTitle className="text-lg font-headline">The Pass Guarantee</CardTitle>
                        </CardHeader>
                        <CardContent className="p-2 text-sm">
                            <p>We are confident in our system. If you complete the 27-day challenge (all mock exams and adaptive quizzes) and still do not pass your official CFMAS exam, we will provide a **100% no-questions-asked refund**.</p>
                        </CardContent>
                    </Card>

                    <Tabs defaultValue="individual" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="individual">For Individuals</TabsTrigger>
                            <TabsTrigger value="agency">For Agencies</TabsTrigger>
                        </TabsList>
                        <TabsContent value="individual" className="mt-4">
                            <div className="p-6 bg-primary/10 rounded-lg text-center">
                                <h3 className="font-headline text-lg font-semibold mb-2 flex items-center justify-center gap-2">
                                    <CreditCard className="h-6 w-6 text-primary"/>
                                    Instant Automated Access
                                </h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Pay securely with your credit card. Your account will be activated instantly upon payment.
                                </p>
                                <Link href="/signup" passHref className="w-full">
                                    <Button size="lg" className="w-full text-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
                                       Pay with Card & Get Started <ArrowRight className="ml-2 h-5 w-5"/>
                                    </Button>
                                </Link>
                                <p className="text-xs text-muted-foreground mt-2">(This will link to Stripe checkout in the future)</p>
                            </div>
                        </TabsContent>
                        <TabsContent value="agency" className="mt-4">
                            <div className="p-6 bg-secondary/50 rounded-lg text-left">
                                <h3 className="font-headline text-lg font-semibold mb-2 flex items-center gap-2">
                                     <Building className="h-6 w-6 text-foreground"/>
                                     PayNow for Corporate / Manual Payment
                                </h3>
                                <div className="text-sm space-y-2">
                                    <p>1. Pay <strong className="text-primary">S$99</strong> via PayNow to UEN:</p>
                                    <p className="font-mono bg-background p-2 my-2 rounded text-center text-lg">T24LL0209G</p>
                                    <p>2. **Crucially**, in the payment reference/comment field, enter the email address you will use to create your account.</p>
                                    <p className="mt-2">3. After payment, <Link href="/signup" className="text-primary underline">create an account here</Link>. Your access will be manually verified and granted within 12 hours.</p>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                    
                    <div className="pt-8">
                        <h3 className="font-headline text-xl font-semibold mb-4 text-center flex items-center justify-center gap-2">
                            <HelpCircle className="h-6 w-6 text-muted-foreground" />
                            Frequently Asked Questions
                        </h3>
                        <Accordion type="single" collapsible className="w-full">
                            {faqItems.map((item, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger className="text-left font-semibold">{item.question}</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                        {item.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>

                </CardContent>
                <CardFooter className="p-8 justify-center">
                     <Link href="/" passHref>
                        <Button variant="link">Return to Home</Button>
                    </Link>
                </CardFooter>
            </Card>
        </main>
    );
}
