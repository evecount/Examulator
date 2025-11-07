
'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight, BookOpen, Lock } from 'lucide-react';

const exams = [
    { id: 'res5', name: 'RES5' },
    { id: 'm9a', name: 'M9A' },
    { id: 'm9', name: 'M9' },
    { id: 'hi', name: 'HI' },
];

export default function ConversionBanner() {
    return (
        <Card className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg border-0">
            <CardHeader>
                <CardTitle className="flex items-center gap-3">
                    <Lock className="h-6 w-6" />
                    This is a Free Preview
                </CardTitle>
                <CardDescription className="text-blue-100">
                    You're viewing a limited preview of the mock exam. Unlock all questions, AI quizzes, and study guides by joining now.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="mb-4">
                    <h4 className="font-semibold mb-2">Full access includes all 4 exams:</h4>
                    <div className="flex flex-wrap gap-2">
                        {exams.map(exam => (
                            <div key={exam.id} className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                                <BookOpen className="h-4 w-4" />
                                <span>{exam.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <Link href="/join" passHref>
                    <Button variant="secondary" size="lg" className="w-full text-base bg-white text-blue-700 hover:bg-gray-100 font-bold shadow-md">
                        Unlock Full Access Now
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </Link>
            </CardContent>
        </Card>
    );
}
