
'use client';

import { useState } from 'react';
import ExamView from '@/components/exam-view';
import MatchingGame from '@/components/matching-game';
import type { QuestionWithAnswer, MatchingQuestion } from '@/lib/types';
import { BrainCircuit, Loader2 } from 'lucide-react';
import ExamSelection from '@/components/exam-selection';
import { getExamData } from '@/lib/exams';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import { useParams } from 'next/navigation';

type ExamState = {
  questions: QuestionWithAnswer[];
  part: 'Part I' | 'Part II' | 'Speed Quiz';
  questionSet: string;
  type: 'quiz';
} | {
  questions: MatchingQuestion[];
  part: 'Part II';
  questionSet: string;
  type: 'matching';
};

// Helper function to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
}


export default function ExamPage() {
  const [examState, setExamState] = useState<ExamState | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const params = useParams();
  const examId = params.examId as string;

  const { questionSets, matchingQuestionSets, textbookContent, examName } = getExamData(examId);

  const handleStartExam = (part: 'Part I' | 'Part II', questionSet: string) => {
    if (matchingQuestionSets && matchingQuestionSets[questionSet] && part === 'Part II') {
      setExamState({
        questions: matchingQuestionSets[questionSet],
        part: part,
        questionSet: questionSet,
        type: 'matching',
      });
    } else {
      const questionsForPart = questionSets[questionSet]?.filter(q => q.part === part) || [];
      setExamState({
        questions: questionsForPart,
        part,
        questionSet,
        type: 'quiz'
      });
    }
  };
  
  const handleStartSpeedQuiz = () => {
    // Consolidate all available questions from all sets into a single array
    const allQuestions = Object.values(questionSets).flat();
    
    // Shuffle the array and take the first 15 questions
    const randomQuestions = shuffleArray(allQuestions).slice(0, 15);

    setExamState({
      questions: randomQuestions,
      part: 'Speed Quiz',
      questionSet: 'Randomized',
      type: 'quiz'
    });
  };

  const handleGoBack = () => {
    setExamState(null);
  };

  const renderContent = () => {
    if (isGenerating) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-8">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Generating your quiz...</p>
                <p className="text-muted-foreground">This may take a moment.</p>
            </div>
        )
    }

    if (!examState) {
      return (
        <ExamSelection 
          onStartExam={handleStartExam} 
          examId={examId}
          questionSets={questionSets}
          matchingQuestionSets={matchingQuestionSets}
          onStartAiQuiz={handleStartSpeedQuiz}
          hasAiQuiz={examId === 'res5'}
        />
      );
    }

    if (examState.type === 'matching') {
      return (
        <MatchingGame
          partName={`${examState.questionSet} - ${examState.part}`}
          items={examState.questions}
          onGoBack={handleGoBack}
        />
      );
    }

    return (
      <ExamView
        partName={`${examState.questionSet} - ${examState.part}`}
        questions={examState.questions}
        duration={examState.part === 'Part I' ? 110 : (examState.part === 'Speed Quiz' ? 20 : 40)}
        onGoBack={handleGoBack}
        textbookContent={textbookContent}
      />
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12 relative">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          {examName} Mock Exam
        </h1>
        <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
          <BrainCircuit className="w-5 h-5 mr-2" />
          A digital version of your mock exam.
        </p>
        <Link href="/" passHref className="absolute top-0 left-0">
          <Button variant="outline">
            <Home className="mr-2 h-4 w-4" />
            Hub
          </Button>
        </Link>
      </header>
      {renderContent()}
    </main>
  );
}
