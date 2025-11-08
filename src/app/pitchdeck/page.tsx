
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { slides } from '@/lib/data/case_study_proof.json';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function PitchDeckPage() {
    const plugin = React.useRef(
        Autoplay({ delay: 12000, stopOnInteraction: true })
    )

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
                           <p className="font-mono text-muted-foreground">[High-Level Diagram of ML Architecture: Ingest -&gt; Process -&gt; Intervene]</p>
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
                     {slide.type === 'universal_framework' && 'table' in slide && slide.table && (
                        <div className="mt-6">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        {(slide.table.headers as string[]).map(header => <TableHead key={header}>{header}</TableHead>)}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {(slide.table.rows as {domain: string, entity: string, metric: string}[]).map(row => (
                                        <TableRow key={row.domain}>
                                            <TableCell className="font-bold">{row.domain}</TableCell>
                                            <TableCell>{row.entity}</TableCell>
                                            <TableCell>{row.metric}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                     )}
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
        <CarouselPrevious />
        <CarouselNext />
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
