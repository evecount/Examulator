
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Brain, FileText, Percent, User, Download, ShieldCheck, Zap, MonitorPlay } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const examLinks = [
  { id: 'res5', name: 'RES5 Exam', icon: BookOpen },
  { id: 'm9a', name: 'M9A Exam', icon: BookOpen },
  { id: 'm9', name: 'M9 Exam', icon: BookOpen },
  { id: 'hi', name: 'HI Exam', icon: BookOpen },
];

const referenceLinks = [
  { href: '/cpf', name: 'CPF Reference', description: 'Key facts for CPF & related schemes.', icon: FileText },
  { href: 'ratios', name: 'Financial Ratios', description: 'Essential personal finance ratios for client analysis.', icon: Percent },
]

const valueProps = [
    {
        icon: ShieldCheck,
        title: "Zero-Bias Study Fellow",
        description: "Our AI gives you an objective chance at success every time, free from the bias or lowered expectations of human systems. Your progress is based purely on cognitive need."
    },
    {
        icon: Zap,
        title: "Accelerated Learning Scaffolding",
        description: "The system monitors for fatigue and confusion, using Behavioral Scaffolding to intervene before you quit. It helps you return to skipped topics and ensures you finish the exam path."
    },
    {
        icon: MonitorPlay,
        title: "True Digital Exam Simulation",
        description: "Prepare for the computer-based test environment. Our AI is trained on actual testing body styles, providing questions that are accurate—or even harder—than the CFMAS exam."
    }
]

export default function Home() {
  const { user, loading } = useUser();

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="flex justify-between items-center mb-8">
            <nav className="flex items-center gap-6 text-sm">
                <Link href="/" className="font-bold text-lg text-primary">EXAMULATOR</Link>
                <Link href="/learn" className="text-muted-foreground hover:text-primary transition-colors">Why Learning is Hard</Link>
                <Link href="/methodology" className="text-muted-foreground hover:text-primary transition-colors">Our Method</Link>
            </nav>
             <div>
              {loading ? (
                 <Button variant="outline" size="icon" disabled>
                    <User className="h-5 w-5" />
                 </Button>
              ) : user && !user.isAnonymous ? (
                <Link href="/profile" passHref>
                   <Button variant="outline" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <div className="flex items-center gap-2">
                    <Link href="/login" passHref>
                       <Button variant="ghost">Login</Button>
                    </Link>
                    <Link href="/join" passHref>
                        <Button>Sign Up</Button>
                    </Link>
                </div>
              )}
            </div>
        </header>

        <div className="text-center my-16">
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
                CFMAS Guaranteed: Pass All 4 Exams in 27 Days.
            </h1>
            <p className="text-muted-foreground mt-4 text-lg max-w-3xl mx-auto">Your Personal AI Study Fellow That Adapts to You and Eliminates Rote Learning.</p>
        </div>


      <div className="max-w-5xl mx-auto">
        
        <div className="relative mb-16">
             <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
                 <Card className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white p-8 shadow-2xl w-full max-w-4xl animate-in fade-in-50 duration-1000 rounded-2xl">
                   <Tabs defaultValue="diagnostic" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 bg-purple-900/50 text-purple-200">
                            <TabsTrigger value="diagnostic" className="data-[state=active]:bg-white/90 data-[state=active]:text-purple-800 data-[state=active]:shadow-lg">AI Diagnostic</TabsTrigger>
                            <TabsTrigger value="mock" className="data-[state=active]:bg-white/90 data-[state=active]:text-purple-800 data-[state=active]:shadow-lg">Try a Mock Exam</TabsTrigger>
                        </TabsList>
                        <TabsContent value="diagnostic" className="mt-6">
                           <Card className="bg-white/10 dark:bg-black/20 text-white border-white/20">
                               <CardHeader>
                                   <CardTitle className="font-headline text-3xl font-bold">The Bias-Free AI Diagnostic</CardTitle>
                                   <CardDescription className="text-purple-200">Take this 3-Minute Assessment to Uncover the Gaps Static Test Banks Can't See.</CardDescription>
                               </CardHeader>
                               <CardContent className="text-center">
                                   <div className="bg-black/20 p-4 rounded-lg italic text-purple-100 max-w-2xl mx-auto">
                                        <p><strong>The Truth About Why Candidates Fail.</strong></p>
                                        <p className="text-sm mt-1">Standard mock papers use <strong>recycled, predictable questions</strong>. The real exam tests <strong>deep conceptual understanding</strong> with 'wildcard' questions—that's why candidates feel prepared but still fail. Our AI starts by testing your understanding, not your memory.</p>
                                   </div>
                                   <Link href="/survey" passHref className="mt-6 inline-block">
                                       <Button size="lg" className="text-base bg-white text-purple-700 hover:bg-gray-100 font-bold shadow-lg">
                                         Start Your 27-Day Challenge Now <ArrowRight className="ml-2 h-5 w-5" />
                                       </Button>
                                   </Link>
                               </CardContent>
                           </Card>
                        </TabsContent>
                        <TabsContent value="mock" className="mt-6">
                             <Card className="bg-white/10 dark:bg-black/20 text-white border-white/20">
                               <CardHeader>
                                   <CardTitle className="font-headline text-3xl font-bold">Dive Straight In</CardTitle>
                                   <CardDescription className="text-purple-200">Ready to test your knowledge? Jump into a full mock exam for any of the CFMAS modules right now.</CardDescription>
                               </CardHeader>
                               <CardContent className="text-center">
                                  <div className="bg-black/20 p-4 rounded-lg italic text-purple-100 max-w-2xl mx-auto">
                                       <p>Our mock exams are designed to be harder than the real thing, using AI-vetted questions that simulate the actual computer-based test environment.</p>
                                  </div>
                                   <Link href="#exam-hub" passHref className="mt-6 inline-block">
                                       <Button size="lg" variant="secondary" className="text-base font-bold shadow-lg">
                                         Go to Exam Hub <ArrowRight className="ml-2 h-5 w-5" />
                                       </Button>
                                   </Link>
                               </CardContent>
                             </Card>
                        </TabsContent>
                    </Tabs>
                </Card>
            </div>

            <div className="space-y-12">
                 <div>
                    <div className="text-center mb-8">
                         <h2 className="font-headline text-3xl font-bold">Free Study Aids</h2>
                         <p className="text-muted-foreground mt-2">Get a head start with our free, high-value study materials.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                        <Link href="/free-download" passHref>
                          <Card className="h-full flex flex-col bg-amber-50 hover:border-amber-500 hover:shadow-lg transition-all group border-amber-200">
                            <CardHeader>
                              <CardTitle className="flex items-center gap-3">
                                <Download className="w-6 h-6 text-amber-600 group-hover:scale-110 transition-transform" />
                                Free RES5 Study Aid
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                              <CardDescription>Get our "dynamite" numerical list for the RES5 exam in exchange for your email.</CardDescription>
                            </CardContent>
                          </Card>
                        </Link>
                        <Link href="/free-download" passHref>
                           <Card className="h-full flex flex-col bg-sky-50 hover:border-sky-500 hover:shadow-lg transition-all group border-sky-200">
                             <CardHeader>
                               <CardTitle className="flex items-center gap-3">
                                 <Brain className="w-6 h-6 text-sky-600 group-hover:scale-110 transition-transform" />
                                 Free 100 Flashcards
                               </CardTitle>
                             </CardHeader>
                             <CardContent className="flex-grow">
                               <CardDescription>Get a deck of 100 flashcards covering 25 questions from each of the 4 main exams.</CardDescription>
                             </CardContent>
                           </Card>
                         </Link>
                    </div>
                </div>

                <div id="exam-hub">
                    <div className="text-center mb-8">
                         <h2 className="font-headline text-3xl font-bold">Exam Hub</h2>
                         <p className="text-muted-foreground mt-2">Select an exam or reference guide to begin.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {examLinks.map((exam) => (
                        <Link key={exam.id} href={`/exam/${exam.id}`} passHref>
                          <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all group">
                            <CardHeader>
                              <CardTitle className="flex items-center gap-3">
                                <exam.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                                {exam.name}
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                              <CardDescription>Practice questions and materials for the {exam.name}.</CardDescription>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                      {referenceLinks.map((ref) => (
                        <Link key={ref.href} href={ref.href} passHref>
                          <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all group">
                            <CardHeader>
                              <CardTitle className="flex items-center gap-3">
                                <ref.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                                {ref.name}
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                              <CardDescription>{ref.description}</CardDescription>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                </div>
            </div>
        </div>
        
        <div className="text-center mb-12 mt-24">
             <h2 className="font-headline text-3xl font-bold">Why The Examulator Works: Your Bespoke ML Engine</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {valueProps.map((prop) => (
                <div key={prop.title} className="text-center p-4">
                    <prop.icon className="mx-auto h-10 w-10 text-primary mb-3" />
                    <h3 className="font-headline font-semibold">{prop.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{prop.description}</p>
                </div>
            ))}
        </div>
      </div>
      
      <footer className="mt-16 pt-8 border-t text-center text-muted-foreground">
          <h3 className="font-headline text-lg font-semibold text-foreground">Need a Custom Learning Architecture?</h3>
          <p className="mt-2 max-w-2xl mx-auto text-sm">
             The Examulator is built on a proprietary multi-AI methodology designed by an AI Architect. We deliver solutions that tailor learning to <strong>age, language, and topic</strong> for maximum LTV and results.
          </p>
          <p className="mt-4">
              <Link href="/pitchdeck" className="text-primary hover:underline font-semibold flex items-center justify-center gap-2">
                  <Brain className="w-4 h-4" />
                  Discover Custom ML Solutions for Your Training Needs →
              </Link>
          </p>
      </footer>
    </main>
  );
}
