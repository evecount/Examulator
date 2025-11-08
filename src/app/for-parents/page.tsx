
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Shield, Telescope, Users, Zap, Mail, Home } from 'lucide-react';
import Link from 'next/link';

const aiFellowFeatures = [
    {
        title: 'The Bias-Free, Judgment-Free Tutor',
        description: "Our AI has no 'bad days.' It has zero bias. It will never label your child 'lazy' or 'bad at math.' It provides a 100% safe, objective, and supportive space for students to fail, learn, and master a topic without fear of judgment.",
        icon: Heart
    },
    {
        title: 'Behavioral Scaffolding for Diverse Learners',
        description: "Our AI is designed to support ADHD and ESL needs. It detects when a student is frustrated or distracted and gently intervenes—like a skilled guide—to bring them back to a skipped question or re-frame a hard concept. It prevents the downward spiral of 'I can't do this.'",
        icon: Zap
    },
    {
        title: 'The Parent-Teacher Dashboard',
        description: "You are no longer in the dark. Our multi-stakeholder dashboard gives you aggregate insights into your child's progress. You can see their conceptual strengths and weaknesses, empowering you to support them effectively—without having to do the teaching yourself.",
        icon: Telescope
    }
]

export default function ForParentsPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12 md:mb-16">
         <div className="mb-8 flex justify-center">
            <Link href="/" passHref>
                <Button variant="outline">
                    <Home className="h-5 w-5 mr-2" />
                    Back to Main Page
                </Button>
            </Link>
         </div>
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
          Why Spend S$1,000/Month on a Tutor Who Is Guessing?
        </h1>
        <h2 className="text-primary mt-4 text-lg md:text-xl font-semibold max-w-3xl mx-auto">
            Our AI Study Fellow is a Bias-Free, Empirical Engine That Learns <em>How</em> Your Child <em>Actually</em> Learns.
        </h2>
      </header>

      <div className="max-w-4xl mx-auto">

        <section className="text-lg text-center space-y-6 text-muted-foreground mb-16">
            <p>You are already doing everything you can. You're spending <strong>S$400, S$1,000, or even S$7,000 a month</strong> on "branded" tuition centers and ex-MOE tutors.</p>
            <p>And you are still frustrated.</p>
            <p className="text-foreground font-semibold">That's because the entire $60B "learning styles" industry is a scientific "neuromyth". You are paying a premium for 30-year-old guesswork. Tutors are not bad people, but they are <em>human</em>. They carry biases and cannot possibly track the thousands of micro-behaviors that define your child's unique learning path.</p>
        </section>
        
        <section className="max-w-4xl mx-auto bg-primary/5 p-8 rounded-lg mb-16 border border-primary/20">
            <div className="text-center">
                <h2 className="font-headline text-3xl font-bold text-gray-900">Our Solution: The Empirical, Bias-Free Mandate</h2>
                <div className="mt-4 text-muted-foreground text-lg space-y-4">
                    <p>This is not EdTech. This is a new methodology.</p>
                    <p>Our system is built on <strong>empirical, behavioral data.</strong> We don't ask your child if they <em>think</em> they're a "visual learner." We <strong>observe</strong> them. We track their hesitation on a math problem, their error patterns in an essay, and their fatigue signals after 20 minutes of study.</p>
                    <p className="font-bold text-primary">We are "reverse-engineering" their unique cognitive model to build a Personalized Learning Profile (PLP) that is based on <em>proof</em>, not preferences.</p>
                </div>
            </div>
        </section>

        <section className="mb-16">
            <div className="text-center mb-12">
                <h2 className="font-headline text-4xl font-bold">The AI Study Fellow: A 24/7 Support System</h2>
                <p className="text-muted-foreground mt-2 text-lg">Our engine provides a level of support that a human tutor simply cannot.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {aiFellowFeatures.map((feature) => (
                    <Card key={feature.title} className="text-center border-0 shadow-lg p-4">
                        <CardHeader>
                            <feature.icon className="w-10 h-10 text-primary mb-3 mx-auto"/>
                            <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        <section className="bg-muted py-16 rounded-lg mb-16 text-center px-4">
            <h2 className="font-headline text-3xl font-bold">Our Model: The Lifetime Learning Engine</h2>
            <p className="text-muted-foreground mt-4 max-w-3xl mx-auto">The Examulator is subject-agnostic. You (or your school) load the curriculum—Math, Science, History, or even professional exams—and our AI provides the <em>methodology</em> to master it.</p>
            <p className="text-foreground font-semibold mt-4 max-w-3xl mx-auto">This is a <strong>"Pay-When-You-Need"</strong> utility. Your child's <strong>Personalized Learning Profile (PLP)</strong> is theirs for life. You simply activate the engine whenever they have a new subject to conquer.</p>
        </section>

        <Card className="text-center p-8 bg-green-50 border-green-200 shadow-xl">
            <CardHeader>
                 <Users className="mx-auto h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="font-headline text-3xl text-green-900">Join Our "Genesis Pilot Program"</CardTitle>
                <CardDescription className="mt-4 text-base text-green-800 max-w-2xl mx-auto">
                    We are not here to sell you another subscription. We are here to build the future of education <em>with</em> you. We are seeking <strong>20 "Founding Families"</strong> for our Genesis Pilot Program.
                </CardDescription>
                <CardDescription className="mt-4 text-base text-green-800 max-w-2xl mx-auto">
                     We will deploy the full <strong>AI Study Fellow</strong> for your child, for free. In exchange, you will partner with us—as a fellow parent—to provide the feedback needed to refine the engine. This is your chance to stop <em>buying</em> tutors and start <em>building</em> the exact custom, bias-free engine you've always wished your child had.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Link href="https://www.linkedin.com/company/examulator/" passHref target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="text-lg bg-green-600 hover:bg-green-700 text-white">
                        <Mail className="mr-2 h-5 w-5" />
                        Apply for the Genesis Pilot Program
                    </Button>
                </Link>
            </CardContent>
        </Card>

      </div>
    </main>
  );
}
