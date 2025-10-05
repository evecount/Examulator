
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle2, Shuffle, ShieldCheck, XCircle } from 'lucide-react';
import { type MatchingQuestion } from '@/lib/types';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';


interface MatchingGameProps {
  partName: string;
  items: MatchingQuestion[];
  onGoBack: () => void;
}

type Item = {
  id: string;
  text: string;
  type: 'notice' | 'content';
  matchId: string;
};

// Helper to shuffle arrays
const shuffle = <T,>(array: T[]): T[] => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
};

export default function MatchingGame({ partName, items, onGoBack }: MatchingGameProps) {
  const [shuffledNotices, setShuffledNotices] = useState<Item[]>([]);
  const [shuffledContents, setShuffledContents] = useState<Item[]>([]);
  
  const [selectedNotice, setSelectedNotice] = useState<Item | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({}); // { noticeId: contentId }
  const [results, setResults] = useState<Record<string, boolean>>({}); // { noticeId: isCorrect }
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const notices = items.map(i => ({ id: i.id, text: i.notice, type: 'notice' as const, matchId: i.id }));
    const contents = items.map(i => ({ id: i.id, text: i.content, type: 'content' as const, matchId: i.id }));

    setShuffledNotices(shuffle(notices));
    setShuffledContents(shuffle(contents));
    // Reset state on new items
    setSelectedNotice(null);
    setMatches({});
    setResults({});
    setIsFinished(false);
  }, [items]);

  const handleNoticeSelect = (notice: Item) => {
    if (isFinished || matches[notice.id]) return;
    setSelectedNotice(notice);
  };

  const handleContentSelect = (content: Item) => {
    if (isFinished || !selectedNotice || Object.values(matches).includes(content.id)) return;

    const newMatches = { ...matches, [selectedNotice.id]: content.id };
    setMatches(newMatches);

    const isCorrect = selectedNotice.matchId === content.matchId;
    const newResults = { ...results, [selectedNotice.id]: isCorrect };
    setResults(newResults);
    
    setSelectedNotice(null);

    if (Object.keys(newMatches).length === items.length) {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setShuffledNotices(shuffle(shuffledNotices));
    setShuffledContents(shuffle(shuffledContents));
    setSelectedNotice(null);
    setMatches({});
    setResults({});
    setIsFinished(false);
  }

  const score = Object.values(results).filter(Boolean).length;
  const total = items.length;
  const finalScore = total > 0 ? (score / total) * 100 : 0;
  const targetScore = 80;

  if (isFinished && Object.keys(matches).length === total) {
      return (
      <Card className="max-w-4xl mx-auto text-center p-8 shadow-xl border-primary/50">
        <CardHeader>
          <ShieldCheck className={`mx-auto h-16 w-16 ${finalScore >= targetScore ? 'text-green-500' : 'text-destructive'}`} />
          <CardTitle className="font-headline text-3xl mt-4">Game Finished!</CardTitle>
           <CardTitle className="text-xl mt-2">{partName}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-lg mb-6">You have matched all the items.</p>
          <div className="mt-6">
            <p className="text-xl">Your Score:</p>
            <p className={`text-5xl font-bold mt-2 ${finalScore >= targetScore ? 'text-green-500' : 'text-destructive'}`}>{finalScore.toFixed(0)}%</p>
            <p className="text-muted-foreground mt-1">({score} out of {total} correct)</p>
          </div>
            {finalScore >= targetScore ? (
              <p className="mt-4 text-green-600 font-bold text-lg">
                PASSING GRADE ACHIEVED! (Target: {targetScore}%)
              </p>
            ) : (
              <p className="mt-4 text-red-600 font-bold text-lg">
                More practice needed. (Target: {targetScore}%)
              </p>
            )}
        </CardContent>
         <CardFooter className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button onClick={onGoBack} variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Selection
            </Button>
            <Button onClick={handleReset}>
                <Shuffle className="mr-2 h-4 w-4" />
                Play Again
            </Button>
         </CardFooter>
      </Card>
    );
  }


  return (
    <div className="max-w-7xl mx-auto">
        <Card className="mb-6 sticky top-4 z-10 shadow-md backdrop-blur-sm bg-card/90">
            <CardHeader>
                <CardTitle className="font-headline flex justify-between items-center">
                    <span>{partName} - Match the Notice</span>
                    <Badge variant="secondary">{Object.keys(matches).length} / {items.length} Matched</Badge>
                </CardTitle>
            </CardHeader>
        </Card>
      
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Notices Column */}
            <div className="space-y-3">
                <h2 className="font-headline text-xl text-center">FAA Notice No.</h2>
                {shuffledNotices.map((notice) => {
                    const isSelected = selectedNotice?.id === notice.id;
                    const isMatched = !!matches[notice.id];
                    const isCorrect = results[notice.id];

                    return (
                        <div
                            key={notice.id}
                            onClick={() => handleNoticeSelect(notice)}
                            className={cn(
                                "p-4 rounded-lg border-2 text-center font-bold text-lg cursor-pointer transition-all",
                                {
                                    "cursor-not-allowed opacity-50": isMatched,
                                    "ring-4 ring-primary ring-offset-2": isSelected,
                                    "border-input hover:border-primary": !isMatched,
                                    "bg-green-500/10 border-green-500": isMatched && isCorrect,
                                    "bg-destructive/10 border-destructive": isMatched && !isCorrect,
                                }
                            )}
                        >
                            {notice.text}
                        </div>
                    );
                })}
            </div>

            {/* Contents Column */}
            <div className="space-y-3">
                 <h2 className="font-headline text-xl text-center">Key Content / Rule</h2>
                {shuffledContents.map((content) => {
                    const isMatched = Object.values(matches).includes(content.id);
                    let isCorrectMatch = false;
                     if(isMatched) {
                        const noticeId = Object.keys(matches).find(k => matches[k] === content.id);
                        if(noticeId) {
                            isCorrectMatch = results[noticeId] === true;
                        }
                     }

                    return (
                        <div
                            key={content.id}
                            onClick={() => handleContentSelect(content)}
                            className={cn(
                                "p-4 rounded-lg border-2 flex items-center justify-center text-sm min-h-[70px] cursor-pointer transition-all",
                                {
                                    "cursor-not-allowed opacity-50": isMatched,
                                    "hover:border-primary": !selectedNotice,
                                    "cursor-pointer ring-4 ring-primary ring-offset-2": selectedNotice,
                                     "bg-green-500/10 border-green-500": isMatched && isCorrectMatch,
                                     "bg-destructive/10 border-destructive": isMatched && !isCorrectMatch,
                                }
                            )}
                        >
                            <span dangerouslySetInnerHTML={{ __html: content.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                        </div>
                    );
                })}
            </div>
        </div>
         <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" className="text-muted-foreground"><ArrowLeft className="mr-2 h-4 w-4"/> Back to Selection</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure you want to go back?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Your progress for this game will be lost.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={onGoBack}>Yes, Go Back</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button onClick={handleReset} variant="outline">
                <Shuffle className="mr-2 h-4 w-4" />
                Reset Board
            </Button>
       </div>
    </div>
  );
}
