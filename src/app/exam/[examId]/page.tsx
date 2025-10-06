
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
import { generateQuestions } from '@/ai/flows/question-generator-flow';

type ExamState = {
  questions: QuestionWithAnswer[];
  part: 'Part I' | 'Part II' | 'AI Speed Quiz';
  questionSet: string;
  type: 'quiz';
} | {
  questions: MatchingQuestion[];
  part: 'Part II';
  questionSet: string;
  type: 'matching';
};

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
  
  const handleStartAiQuiz = async () => {
    setIsGenerating(true);
    try {
      // Consolidate all available questions into a single text block to be used as context.
      const allMockQuestionsText = Object.values(questionSets)
        .flat()
        .map(q => `Q: ${q.questionText}\nOptions: ${q.options.join(', ')}\nA: ${q.correctAnswer}\nExplanation: ${q.explanation}`)
        .join('\n\n');
      
      const generatedQuestions = await generateQuestions({
        textbookContent: allMockQuestionsText, // Use mock questions as the source
        numQuestions: 15,
      });

      setExamState({
        questions: generatedQuestions,
        part: 'AI Speed Quiz',
        questionSet: 'AI Generated',
        type: 'quiz'
      });
    } catch (error) {
      console.error("Failed to generate AI quiz:", error);
      // Optionally, show a toast or error message to the user
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGoBack = () => {
    setExamState(null);
  };

  const renderContent = () => {
    if (isGenerating) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-8">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Generating your AI Speed Quiz...</p>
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
          onStartAiQuiz={handleStartAiQuiz}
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
        duration={examState.part === 'Part I' ? 110 : (examState.part === 'AI Speed Quiz' ? 20 : 40)}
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
