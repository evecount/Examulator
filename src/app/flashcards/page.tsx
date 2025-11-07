
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Brain } from 'lucide-react';
import Link from 'next/link';

// We can populate this with actual flashcard data later
const flashcards = [
    { exam: 'RES5', question: 'What is the minimum CPD hours for a new rep?', answer: '24 supplementary hours' },
    { exam: 'M9A', question: 'What is a key risk of a Structured Note?', answer: 'Credit risk of the issuer, as it is an unsecured debenture.' },
    { exam: 'M9', question: 'What is the purpose of the Bid-Offer Spread in an ILP?', answer: 'To cover the insurer\'s acquisition and distribution costs (Initial Sales Charge).' },
    { exam: 'HI', question: 'What is the order of expense participation in an IP claim?', answer: '1. Pro-ration -> 2. Deductible -> 3. Co-insurance.' },
];

export default function FlashcardsPage() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12">
            <header className="text-center mb-8 md:mb-12 relative">
                <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
                    Free Flashcard Deck
                </h1>
                <p className="text-primary mt-2 text-lg flex items-center justify-center">
                    <Brain className="w-5 h-5 mr-2" />
                    A selection of key questions to jumpstart your revision.
                </p>
                <Link href="/" passHref className="absolute top-0 left-0">
                    <Button variant="outline">
                        <Home className="mr-2 h-4 w-4" />
                        Hub
                    </Button>
                </Link>
            </header>
            <div className="w-full max-w-4xl mx-auto space-y-8">
                 <Card>
                    <CardHeader>
                        <CardTitle>Sample Flashcards</CardTitle>
                        <CardDescription>Here's a preview of the flashcards. The full deck contains 100 cards across all four exams.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {flashcards.map((card, index) => (
                             <Card key={index} className="group [perspective:1000px]">
                                <div className="relative h-48 w-full rounded-lg shadow-md transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                                    <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-secondary p-4">
                                        <p className="text-xs font-bold text-secondary-foreground/50">{card.exam}</p>
                                        <p className="text-center font-semibold">{card.question}</p>
                                    </div>
                                    <div className="absolute inset-0 h-full w-full rounded-lg bg-primary text-primary-foreground p-4 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                                        <div className="flex h-full flex-col items-center justify-center">
                                            <p className="text-center">{card.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </CardContent>
                </Card>

                <div className="text-center">
                    <Link href="/join" passHref>
                        <Button size="lg">Unlock All 100+ Flashcards & Full Exams</Button>
                    </Link>
                </div>
            </div>
        </main>
    );
}
