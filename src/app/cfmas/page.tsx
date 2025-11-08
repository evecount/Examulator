
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Brain, FileText, Percent, User, Download, ShieldCheck, Zap, MonitorPlay, UploadCloud, CheckCircle, Star, Calculator, BrainCircuit, ListOrdered } from 'lucide-react';
import Link from 'next/link';

const pillars = [
    {
        title: "The Bias-Free AI Diagnostic",
        description: "Our system doesn't use 'learning style' myths. It starts with a 3-minute diagnostic to find your actual cognitive gaps and error patterns.",
        icon: Brain
    },
    {
        title: "The AI Study Fellow",
        description: "Our AI isn't just a quizzer; it's a Bias-Free Tutor that provides Behavioral Scaffolding and explains why wrong answers are wrong, so you stop reinforcing mistakes.",
        icon: User
    },
    {
        title: "'Harder-Than-Real' Mock Exams",
        description: "Our mocks are AI-designed to be harder than the real thing, simulating the 'wildcard' questions that cause others to fail. When you sit for the real exam, it will feel easy.",
        icon: ShieldCheck
    },
    {
        title: "Adaptive Knowledge Training",
        description: "After a mock, the AI builds a custom quiz focused only on your weakest conceptual links, cutting your study time in half.",
        icon: Zap
    }
];

const offerings = [
    {
        title: "Find Your Weakness",
        subtitle: "Take our 3-Minute AI Diagnostic.",
        price: "Free",
        features: ["See your #1 conceptual flaw."],
        cta: "Start My Free Diagnostic",
        href: "/diagnostic/assessment",
        variant: "outline"
    },
    {
        title: "The 27-Day Challenge",
        subtitle: "Full Access to the AI Study Fellow",
        price: "S$129",
        price_desc: "A 40% saving on one retake fee",
        features: [
            "Behavioral Scaffolding & ADHD Support",
            "Unlimited 'Harder-Than-Real' Mock Exams",
            "Adaptive Knowledge Gap Training",
            "The 27-Day Money-Back Guarantee"
        ],
        cta: "Start the 27-Day Challenge",
        href: "/join",
        variant: "default"
    },
    {
        title: "Lifetime Career Pass",
        subtitle: "All Features from the Pro Fellow",
        price: "S$249",
        price_desc: "One-time payment",
        features: [
            "Lifetime Access to your Personalized Learning Profile (PLP)",
            "Access to ALL Future Exams we add (Real Estate, K-12, etc.)"
        ],
        cta: "Get Lifetime Access",
        href: "/join",
        variant: "secondary"
    }
];

const freeResources = [
    {
        title: "CPF Reference Guide",
        description: "A consolidated guide to key CPF facts, figures, and related schemes.",
        href: "/cpf",
        icon: BrainCircuit
    },
    {
        title: "Financial Ratios Guide",
        description: "The four essential ratios for conducting financial health analysis.",
        href: "/ratios",
        icon: Percent
    },
     {
        title: "RES5 Numerics List",
        description: "A rote-learning list of the must-know numbers and timeframes for the RES5 exam.",
        href: "/res5-numerics",
        icon: ListOrdered
    },
    {
        title: "Free Flashcard Deck",
        description: "A selection of key questions to jumpstart your revision across all exams.",
        href: "/flashcards",
        icon: BookOpen
    }
]

export default function CfmasHubPage() {

  return (
    <main className="container mx-auto">
        <section className="text-center py-16 md:py-20">
            <h1 className="font-headline text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                Stop Failing. Start Accelerating.
            </h1>
            <p className="text-primary mt-4 text-xl md:text-2xl font-semibold">Pass All 4 CFMAS Exams (RES5, M9, M9A, HI) in 27 Days. Guaranteed.</p>
        </section>

        <section className="max-w-4xl mx-auto text-lg text-center space-y-6 text-muted-foreground mb-16">
             <p>You know the industry secret: the CMFAS failure rate is over 80%. You've seen the forums. You've heard the horror stories of candidates taking the M9 exam 7 times.</p>
             <p>You're spending months studying "dry," 800-page textbooks and buying outdated, error-filled "mock papers" from Carousell that are nowhere close to the real exam.</p>
             <p className="text-foreground font-semibold">This isn't a you problem. It's a <span className="text-primary">methodology problem.</span></p>
        </section>

        <section className="mb-16">
            <Card className="max-w-4xl mx-auto bg-amber-50 border-amber-200 text-amber-900 p-6 shadow-lg">
                <CardHeader className="p-2 flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <Star className="h-12 w-12 text-amber-500 flex-shrink-0"/>
                    <div>
                        <CardTitle className="text-xl font-headline">The CMFAS General Mock Exam</CardTitle>
                        <CardDescription className="text-amber-800 mt-1">This 60-minute mock exam distills the hardest concepts from all 4 exams (RES5, M9, M9A, HI) into a single, high-impact assessment. Questions have an equal 25% distribution and provide instant rationale to explain why wrong answers are wrong.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="p-2 text-center">
                    <Link href="/diagnostic/assessment" passHref>
                        <Button size="lg" className="text-base bg-amber-600 hover:bg-amber-700 text-white">
                            Start the Free Mock Exam <ArrowRight className="ml-2 h-5 w-5"/>
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </section>

         <section className="max-w-4xl mx-auto bg-primary/5 p-8 rounded-lg mb-16 border border-primary/20">
            <div className="text-center">
                <h2 className="font-headline text-3xl font-bold text-gray-900">The Solution is a Better Engine</h2>
                <div className="mt-4 text-muted-foreground text-lg space-y-4">
                    <p>The "27-Day Challenge" is the real-world proof that our learning engine works. We validated our methodology in the high-stakes, high-failure environment of Singapore's CFMAS financial exams.</p>
                    <p>As a Quantum AI Architect with no finance background, our founder passed 4 of these exams in just 27 days—a 300% acceleration over the industry standard.</p>
                    <p className="font-bold text-primary">This is not another test bank. This is our empirical learning engine, and this is our proof.</p>
                </div>
            </div>
        </section>

        <section className="mb-16">
            <div className="text-center mb-12">
                <h2 className="font-headline text-4xl font-bold">How Our AI Makes You Pass</h2>
                <p className="text-muted-foreground mt-2 text-lg">This is why we can offer a guarantee that our competitors (who just sell "unlimited extensions") can't.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                {pillars.map((pillar) => (
                    <Card key={pillar.title} className="text-center border-0 shadow-lg">
                        <CardHeader>
                            <pillar.icon className="w-10 h-10 text-primary mb-3 mx-auto"/>
                            <CardTitle className="font-headline text-xl">{pillar.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{pillar.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
             <div className="text-center mt-12">
                <Card className="max-w-3xl mx-auto bg-green-50 border-green-200 text-green-900 p-4">
                    <CardHeader className="p-2 flex-row items-center gap-3 justify-center">
                        <ShieldCheck className="h-8 w-8 text-green-600"/>
                        <CardTitle className="text-lg font-headline">The 27-Day Challenge (Our Guarantee)</CardTitle>
                    </CardHeader>
                    <CardContent className="p-2 text-sm">
                        <p>We are so confident in our ML-driven method that we offer a simple guarantee: Pass your exam in 27 days, or your money back. (Terms and conditions apply: Must complete 90% of the AI-driven diagnostic path.)</p>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section className="bg-muted py-16 rounded-lg mb-16">
            <div className="text-center mb-12 px-4">
                <h2 className="font-headline text-4xl font-bold">Choose Your Path to Mastery</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
                {offerings.map((offer) => (
                    <Card key={offer.title} className={`shadow-xl flex flex-col ${offer.variant === 'default' ? 'border-primary border-2' : ''}`}>
                        <CardHeader className="text-center">
                            <CardTitle className="font-headline text-2xl">{offer.title}</CardTitle>
                            <CardDescription>{offer.subtitle}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-4">
                            <div className="text-center">
                                <p className="text-4xl font-bold font-headline">{offer.price}</p>
                                {offer.price_desc && <p className="text-xs text-muted-foreground">{offer.price_desc}</p>}
                            </div>
                            <ul className="space-y-3 text-sm">
                                {offer.features.map((feature, i) => (
                                    <li key={i} className="flex items-start">
                                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardContent>
                             <Link href={offer.href} passHref>
                                <Button size="lg" className="w-full text-base" variant={offer.variant as any}>
                                    {offer.cta} <ArrowRight className="ml-2 h-5 w-5"/>
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        <section className="py-16">
            <div className="text-center mb-12">
                <h2 className="font-headline text-4xl font-bold">Free Study Tools & Resources</h2>
                <p className="text-muted-foreground mt-2 text-lg">A selection of high-value reference guides to get you started.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                 {freeResources.map((resource) => (
                    <Link href={resource.href} key={resource.title} passHref>
                        <Card className="h-full flex flex-col items-center justify-center p-6 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/50">
                            <resource.icon className="h-10 w-10 text-primary mb-3"/>
                            <CardTitle className="font-headline text-lg">{resource.title}</CardTitle>
                            <CardDescription className="text-sm mt-1">{resource.description}</CardDescription>
                        </Card>
                    </Link>
                 ))}
            </div>
        </section>

    </main>
  );
}
