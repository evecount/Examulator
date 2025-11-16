
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Zap, Shield, BrainCircuit, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem, useCarousel } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { slides } from '@/lib/data/case_study_proof.json';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const renderTable = (tableData: any) => (
  <div className="mt-6">
    <Table>
      <TableHeader>
        <TableRow>
          {(tableData.headers as string[]).map(header => <TableHead key={header}>{header}</TableHead>)}
        </TableRow>
      </TableHeader>
      <TableBody>
        {(tableData.rows as any[]).map((row, index) => (
          <TableRow key={index}>
            {Object.values(row).map((cell: any, cellIndex: number) => (
              <TableCell key={cellIndex} dangerouslySetInnerHTML={{ __html: String(cell).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
    {tableData.footer && <p className="text-right font-bold mt-2 pr-4">{tableData.footer}</p>}
  </div>
);

const renderPoints = (pointsData: any) => (
    <div className="mt-6 text-left">
        {pointsData.title && <h3 className="font-headline text-xl font-semibold text-foreground mb-4">{pointsData.title}</h3>}
        <ul className="space-y-4">
            {(pointsData.points as string[]).map((point, i) => (
                <li key={i} className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            ))}
        </ul>
    </div>
);

const renderPlmCard = (plmData: any) => (
    <div className="mt-6 max-w-2xl mx-auto">
        <Card className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white border-primary shadow-2xl">
            <CardHeader>
                <CardTitle className="font-headline text-2xl text-amber-400">Portable Learning Model</CardTitle>
                <CardDescription className="text-gray-400 font-mono text-sm">{plmData.learner_token}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white/10 p-4 rounded-lg">
                        <p className="text-sm text-gray-300">Validated Acceleration</p>
                        <p className="text-3xl font-bold text-white">{plmData.acceleration_rate}x</p>
                    </div>
                    <div className="bg-white/10 p-4 rounded-lg">
                        <p className="text-sm text-gray-300">Primary Cognitive Bias</p>
                        <p className="text-lg font-semibold text-white mt-2">{plmData.primary_cognitive_bias}</p>
                    </div>
                </div>
                 <div>
                    <h4 className="font-semibold text-gray-300 mb-2">Key Mastery Metrics</h4>
                    <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 p-3 bg-white/5 rounded">
                            <Zap className="h-5 w-5 text-green-400"/>
                            <div>
                                <span className="text-gray-400">Optimal Intervention:</span>
                                <strong className="ml-2 font-mono text-green-300">{plmData.optimal_intervention}</strong>
                            </div>
                        </div>
                         <div className="flex items-start gap-2 p-3 bg-white/5 rounded">
                            <BrainCircuit className="h-5 w-5 text-cyan-400 mt-1"/>
                            <div>
                                <span className="text-gray-400">Mastered High-Dissonance Concepts:</span>
                                <ul className="list-disc pl-5 mt-1">
                                    {(plmData.mastered_concepts as string[]).map(concept => (
                                        <li key={concept} className="font-mono text-cyan-300">{concept}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
);


export default function PitchDeckPage() {
    const plugin = React.useRef(
        Autoplay({ delay: 12000, stopOnInteraction: true })
    );

    function CarouselControls() {
        const { scrollPrev, scrollNext } = useCarousel()
        return (
            <>
                <Button
                    variant="outline"
                    size="icon"
                    className="absolute left-[-50px] top-1/2 -translate-y-1/2 hidden md:inline-flex bg-background/50 text-foreground border-foreground/30 hover:bg-background/70 h-12 w-12"
                    onClick={() => scrollPrev()}
                >
                    <ChevronLeft className="h-8 w-8" />
                </Button>
                <Button
                     variant="outline"
                     size="icon"
                    className="absolute right-[-50px] top-1/2 -translate-y-1/2 hidden md:inline-flex bg-background/50 text-foreground border-foreground/30 hover:bg-background/70 h-12 w-12"
                    onClick={() => scrollNext()}
                >
                    <ChevronRight className="h-8 w-8" />
                </Button>
            </>
        )
    }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12 bg-slate-50 flex flex-col items-center justify-center min-h-screen">
       <Carousel
        plugins={[plugin.current]}
        className="w-full max-w-5xl"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
       >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="min-h-[600px] flex flex-col justify-center shadow-lg p-6">
                  <CardHeader className="text-center">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={(slide as any).iconPath} />
                        </svg>
                    </div>
                    <CardTitle className="font-headline text-3xl md:text-4xl">{slide.title}</CardTitle>
                    { 'subtitle' in slide && slide.subtitle && <CardDescription className="text-lg mt-2 max-w-3xl mx-auto font-semibold text-primary">{slide.subtitle}</CardDescription>}
                    {slide.description && <CardDescription className="text-lg mt-2 max-w-3xl mx-auto">{slide.description}</CardDescription>}
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-center">
                     { (slide.type === 'intro' || slide.type === 'origin' || slide.type === 'pipeline_solution' || slide.type === 'solution_holy_grail') && 'points' in slide && slide.points && (
                        <div className="space-y-4 mt-6 text-center max-w-3xl mx-auto">
                            {(slide.points as string[]).map((point, i) => (
                                <p key={i} className="text-lg text-muted-foreground">{point}</p>
                            ))}
                        </div>
                     )}
                     {slide.type === 'architecture' && 'diagram' in slide && (
                        <div className="text-center mt-8 p-8 bg-muted rounded-lg">
                           <p className="font-mono text-muted-foreground">[High-Level Diagram of ML Architecture: Ingest -> Process -> Intervene]</p>
                        </div>
                     )}
                     {slide.type === 'aha_moment' && 'image_cite' in slide && (
                         <div className="text-center mt-8 p-8 bg-muted rounded-lg">
                           <p className="font-mono text-muted-foreground">[Visual: "I didn't know it was expected that I failed." overlayed on the "M9 - 7x Fails" screenshot]</p>
                        </div>
                     )}
                    {slide.type === 'business_model' && 'points' in slide && slide.points && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 text-center">
                            {(slide.points as {title: string, description: string}[]).map((point) => (
                                <div key={point.title} className="p-4 bg-secondary/50 rounded-lg">
                                    <h3 className="font-headline text-xl font-semibold text-foreground">{point.title}</h3>
                                    <p className="text-muted-foreground mt-2">{point.description}</p>
                                </div>
                            ))}
                        </div>
                     )}
                     {slide.type === 'milestones' && 'timeline' in slide && slide.timeline && (
                        <div className="mt-6 space-y-4">
                           {(slide.timeline as {time: string, action: string}[]).map(item => (
                               <div key={item.time} className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
                                   <p className="font-bold font-headline text-primary w-1/4 text-right">{item.time}:</p>
                                   <p className="text-muted-foreground w-3/4">{item.action}</p>
                               </div>
                           ))}
                        </div>
                     )}
                     {slide.type === 'universal_framework' && 'table' in slide && slide.table && renderTable(slide.table)}
                     {slide.type === 'cfo_perspective' && 'costTable' in slide && slide.costTable && renderTable(slide.costTable)}
                     {slide.type === 'cfo_perspective' && 'roiPoints' in slide && slide.roiPoints && renderPoints(slide.roiPoints)}
                     {slide.type === 'coo_perspective' && 'timelineTable' in slide && slide.timelineTable && renderTable(slide.timelineTable)}
                     {slide.type === 'coo_perspective' && 'strategyPoints' in slide && slide.strategyPoints && renderPoints(slide.strategyPoints)}
                    {slide.type === 'founder_plm_card' && 'plm' in slide && slide.plm && renderPlmCard(slide.plm)}
                    {slide.type === 'ask' && (
                         <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                            <div className="text-center p-8 border-dashed border-2 border-primary rounded-lg">
                               <p className="font-headline text-3xl font-bold text-primary">Seeking Pre-Seed Funding</p>
                            </div>
                        </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselControls />
      </Carousel>
       <div className="mt-8">
            <Link href="/" passHref>
                <Button variant="outline">
                    <Home className="mr-2 h-5 w-5" />
                    Return to Main Hub
                </Button>
            </Link>
        </div>
    </main>
  );
}
