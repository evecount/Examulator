
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Home, BarChart, Zap, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const institutionalAdvantages = [
    {
        title: "A 3X Acceleration in 'Time-to-Competence'",
        description: "Our founder, a Quantum AI System Architect, used this exact ML mandate to pass 4 CMFAS exams in 27 days—a 3X acceleration over the 3-month industry norm. Get your new hires licensed, competent, and revenue-generating in a fraction of the time.",
        icon: Zap
    },
    {
        title: "An Auditable, Bias-Free Training Record",
        description: "Our 'Behavioral Sandbox' provides a permanent, auditable data trail of validated competency and supports diverse learners (ADHD/ESL). It gives your managers a real-time dashboard to see exactly which concepts are failing, allowing for surgical, data-driven interventions.",
        icon: ShieldCheck
    },
    {
        title: "Solve the 80% Churn Rate at its Source",
        description: "High exam failure rates drive talent churn. By accelerating pass rates and ensuring true competency, our system fundamentally solves your most expensive retention problem.",
        icon: BarChart
    }
]

export default function PartnerPage() {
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
          Your 80% FA Churn Rate Isn't a People Problem. It's a Methodology Problem.
        </h1>
        <h2 className="text-primary mt-4 text-lg md:text-xl font-semibold max-w-3xl mx-auto">
            We built the empirical ML pipeline to solve it. Stop auditing failures; start engineering success.
        </h2>
      </header>

      <div className="max-w-5xl mx-auto">

        <section className="text-lg text-center space-y-6 text-muted-foreground mb-16">
            <p>The financial advisory industry has a "Crisis of Bad Advice." The average claim for Market Conduct failure is <strong>S$51,599</strong>. The new adjudication limit is <strong>S$150,000</strong>. The industry churn rate is <strong>80%</strong>, driven by exam failure and incompetence.</p>
            <p className="text-foreground font-semibold">You are spending a fortune on static, "one-size-fits-all" mock papers and training programs that have **zero empirical evidence** of improving outcomes. You are training your people to *memorize*, not to *think*.</p>
        </section>
        
        <section className="max-w-4xl mx-auto bg-primary/5 p-8 rounded-lg mb-16 border border-primary/20">
            <div className="text-center">
                <h2 className="font-headline text-3xl font-bold text-gray-900">Our Solution: The Empirical Pipeline</h2>
                <div className="mt-4 text-muted-foreground text-lg space-y-4">
                    <p>We are an **ML architecture firm**, not an EdTech app.</p>
                    <p>Our system is built on **empirical, behavioral data.** We don't ask your trainees if they're "visual learners"; we **"reverse-engineer" their unique learning model** by tracking their hesitation, fatigue, and error patterns in real-time.</p>
                    <p className="font-bold text-primary">We built the "3-Phase ML Mandate"—a proprietary system that studies the act of studying itself.</p>
                </div>
            </div>
        </section>

        <section className="mb-16">
            <div className="text-center mb-12">
                <h2 className="font-headline text-4xl font-bold">The "Behavioral Sandbox": Your Auditable Risk Shield</h2>
                <p className="text-muted-foreground mt-2 text-lg">Our engine provides two unmatchable advantages for your institution.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {institutionalAdvantages.map((feature) => (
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

        <Card className="text-center p-8 bg-green-50 border-green-200 shadow-xl">
            <CardHeader>
                <CardTitle className="font-headline text-3xl text-green-900">The Partnership: A Zero-Cost Empirical Pilot</CardTitle>
                <CardDescription className="mt-4 text-base text-green-800 max-w-3xl mx-auto">
                    We are not here to sell you a software license. We are here to propose a **joint research pilot.** We are offering a Zero-Cost, One-Semester Pilot Program to a select group of SCI Donors and International Schools.
                </CardDescription>
                 <CardDescription className="mt-4 text-base text-green-800 max-w-3xl mx-auto">
                    You provide the curriculum and the cohort. We will deploy our ML engine. In return, we will give you what no other partner can: **a 3X acceleration in pass rates** and the empirical proof of a smarter, more resilient, and more profitable team.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Link href="https://www.linkedin.com/company/examulator/" passHref target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="text-lg bg-green-600 hover:bg-green-700 text-white">
                        <Mail className="mr-2 h-5 w-5" />
                        Request Your Zero-Cost Pilot Program
                    </Button>
                </Link>
            </CardContent>
        </Card>

      </div>
    </main>
  );
}
