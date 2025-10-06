
'use server';
/**
 * @fileOverview A flow for generating quiz questions from a textbook.
 *
 * - generateQuestions - Generates a specified number of quiz questions.
 * - GenerateQuestionsInput - The input type for the generateQuestions function.
 * - QuestionWithAnswer - The output type for a single question.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionSchema = z.object({
    id: z.number().describe('A unique ID for the question, starting from 1.'),
    questionText: z.string().describe('The text of the question.'),
    options: z.array(z.string()).length(4).describe('An array of 4 possible answers.'),
    correctAnswer: z.string().describe('The correct answer from the options.'),
    explanation: z.string().describe('A brief explanation of why the answer is correct, including the rule or chapter reference.'),
    part: z.enum(['Part I', 'Part II']).describe("The exam part this question belongs to, typically 'Part I'.")
});

const GenerateQuestionsInputSchema = z.object({
  textbookContent: z.string().describe('The source content to generate questions from. This can be textbook material or a collection of existing questions.'),
  numQuestions: z.number().int().positive().describe('The number of questions to generate.'),
});

const GenerateQuestionsOutputSchema = z.object({
    questions: z.array(QuestionSchema)
});


export type QuestionWithAnswer = z.infer<typeof QuestionSchema>;
export type GenerateQuestionsInput = z.infer<typeof GenerateQuestionsInputSchema>;

export async function generateQuestions(input: GenerateQuestionsInput): Promise<QuestionWithAnswer[]> {
  const result = await generateQuestionsFlow(input);
  return result.questions;
}

const prompt = ai.definePrompt({
  name: 'questionGeneratorPrompt',
  input: { schema: GenerateQuestionsInputSchema },
  output: { schema: GenerateQuestionsOutputSchema },
  prompt: `You are an expert quiz creator for financial certification exams in Singapore.
  
  Based on the provided source material below, generate exactly {{{numQuestions}}} unique multiple-choice questions that are similar in style and topic to the source.
  
  Each question must:
  1.  Be in the format defined by the output schema (id, questionText, options, correctAnswer, explanation, part).
  2.  Have 4 distinct options (A, B, C, D style, but just the text).
  3.  Have a clearly identified correct answer that exists in the options array.
  4.  Include a concise explanation that references the relevant concept or rule from the source material.
  5.  Be assigned to 'Part I'.
  6.  IDs should be sequential starting from 1.
  7.  Do NOT simply copy questions from the source. Create new, unique questions inspired by the topics.

  Source Material:
  ---
  {{{textbookContent}}}
  ---
  `,
});

const generateQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuestionsFlow',
    inputSchema: GenerateQuestionsInputSchema,
    outputSchema: GenerateQuestionsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("Failed to generate questions.");
    }
    return output;
  }
);
