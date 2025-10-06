
import * as res5 from './res5/questions';
import * as m9 from './m9/questions';
import * as m9a from './m9a/questions';
import * as hi from './hi/questions';

const exams: { [key: string]: any } = {
  res5: { data: res5, name: 'RES5' },
  m9: { data: m9, name: 'M9' },
  m9a: { data: m9a, name: 'M9A' },
  hi: { data: hi, name: 'HI' },
  // Add other exams here as they are created
};

export function getExamData(examId: string) {
  const exam = exams[examId];
  if (!exam) {
    // Return a default structure if exam is not found
    return {
      questionSets: {},
      matchingQuestionSets: null,
      textbookContent: '',
      examName: 'Unknown Exam'
    };
  }

  return {
    questionSets: exam.data.questionSets || {},
    matchingQuestionSets: exam.data.matchingQuestionSets || null,
    textbookContent: exam.data.textbookContent || '',
    examName: exam.name || 'Unnamed Exam'
  };
}
