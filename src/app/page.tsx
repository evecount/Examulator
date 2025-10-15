'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Scale, FileText, BookCopy, BarChart3, Clock } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';

const examLinks = [
  { id: 'res5', name: 'RES5 Exam', icon: BookOpen },
  { id: 'm9a', name: 'M9A Exam', icon: BookOpen },
  { id: 'm9', name: 'M9 Exam', icon: BookOpen },
  { id: 'hi', name: 'HI Exam', icon: BookOpen },
];

const referenceLinks = [
  { href: '/cpf', name: 'CPF Reference', description: 'Key facts for CPF & related schemes.', icon: FileText },
]

function ExamResults() {
  const { user } = useUser();
  const firestore = useFirestore();

  const resultsQuery = user ? query(
    collection(firestore, `users/${user.uid}/examResults`),
    orderBy('completedAt', 'desc')
  ) : null;
  
  const [resultsSnapshot, loading, error] = useCollection(resultsQuery);

  if (!user) {
    return null;
  }
  
  if (loading) {
    return <p>Loading results...</p>
  }
  
  if (error) {
    return <p className="text-destructive">Error loading results: {error.message}</p>
  }

  if (resultsSnapshot?.empty) {
    return (
      <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
          <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium text-muted-foreground">No Exam Results Yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">Complete an exam to see your progress here.</p>
      </div>
    )
  }

  return (
     <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Clock className="w-6 h-6 text-primary" />
          My Recent Results
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Exam</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {resultsSnapshot?.docs.map(doc => {
              const result = doc.data();
              return (
                <TableRow key={doc.id}>
                  <TableCell className="font-medium">{result.partName}</TableCell>
                  <TableCell>
                    <span className={`font-bold ${result.score >= 75 ? 'text-green-600' : 'text-destructive'}`}>{result.score.toFixed(0)}%</span>
                    <span className="text-xs text-muted-foreground ml-2">({result.correctAnswers}/{result.totalQuestions})</span>
                  </TableCell>
                  <TableCell>{format(result.completedAt.toDate(), 'PPp')}</TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default function Home() {
  const { user } = useUser();
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          {user ? `Welcome, ${user.displayName?.split(' ')[0] || 'User'}!` : 'Examplify Hub'}
        </h1>
        <p className="text-indigo-600 mt-2 text-lg">
          {user ? 'Track your progress and keep practicing.' : 'Your central place for mock exams and study guides.'}
        </p>
      </header>
      
      { user && 
        <div className="max-w-6xl mx-auto mb-8">
            <ExamResults />
        </div>
      }

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
        {examLinks.map((exam) => (
          <Link key={exam.id} href={`/exam/${exam.id}`} passHref>
            <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <exam.icon className="w-6 h-6 text-primary" />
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
            <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <ref.icon className="w-6 h-6 text-primary" />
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
    </main>
  );
}
