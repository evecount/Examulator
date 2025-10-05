'use server';

/**
 * @fileOverview A flow to generate question cards from uploaded PDF exams, extracting question text and options verbatim.
 *
 * - generateQuestionCards - A function that handles the generation of question cards.
 * - GenerateQuestionCardsInput - The input type for the generateQuestionCards function.
 * - GenerateQuestionCardsOutput - The return type for the generateQuestionCards function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuestionCardsInputSchema = z.object({
  pdfText: z.string().describe('The text content extracted from the uploaded PDF or TXT exam.'),
});
export type GenerateQuestionCardsInput = z.infer<typeof GenerateQuestionCardsInputSchema>;

const QuestionCardSchema = z.object({
  questionText: z.string().describe('The verbatim text of the question.'),
  options: z.array(z.string()).describe('The verbatim list of options for the question.'),
});

const GenerateQuestionCardsOutputSchema = z.array(QuestionCardSchema).describe('An array of question cards extracted from the text.');
export type GenerateQuestionCardsOutput = z.infer<typeof GenerateQuestionCardsOutputSchema>;

export async function generateQuestionCards(input: GenerateQuestionCardsInput): Promise<GenerateQuestionCardsOutput> {
  return generateQuestionCardsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuestionCardsPrompt',
  input: {schema: GenerateQuestionCardsInputSchema},
  output: {schema: GenerateQuestionCardsOutputSchema},
  prompt: `You are an expert at extracting multiple-choice questions from raw text.

  Given the following text extracted from an exam document, identify each question and its corresponding options.

  - Each question starts with a number followed by a period (e.g., "1.", "2.").
  - Options for each question are typically labeled with letters (e.g., "A.", "B.", "C.", "D.").
  - Extract the question text and all of its options verbatim.
  - The first option listed should be considered the correct answer.

  Return a valid JSON array of objects, where each object represents a question and has two fields: "questionText" and "options".

  Text: {{{pdfText}}}
  `,
});

const generateQuestionCardsFlow = ai.defineFlow(
  {
    name: 'generateQuestionCardsFlow',
    inputSchema: GenerateQuestionCardsInputSchema,
    outputSchema: GenerateQuestionCardsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
