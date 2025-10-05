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
  id: z.number().describe('The question number.'),
  part: z.string().describe('The part of the exam (e.g., "Part I" or "Part II").'),
  questionText: z.string().describe('The verbatim text of the question.'),
  options: z.array(z.string()).describe('The verbatim list of options for the question, labeled A, B, C, D.'),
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
  prompt: `You are an expert at parsing and extracting multiple-choice questions from raw text.

Given the following text extracted from an exam document, identify each question, its corresponding options, and which part of the exam it belongs to.

- The document is split into two sections: "PART I" and "PART II".
- Each question starts with a number followed by a period (e.g., "1.", "2.").
- Options for each question are typically labeled with capital letters (e.g., "A.", "B.", "C.", "D.").
- Extract the question number, the part it belongs to, the full question text, and all of its options verbatim.
- Ensure the options are returned in the correct order (A, B, C, D).
- The entire document text is provided. Process all questions from both Part I and Part II.

Return a valid JSON array of objects, where each object represents a question and has four fields: "id", "part", "questionText", and "options".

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
