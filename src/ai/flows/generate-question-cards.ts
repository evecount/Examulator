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
  pdfText: z.string().describe('The text content extracted from the uploaded PDF exam.'),
});
export type GenerateQuestionCardsInput = z.infer<typeof GenerateQuestionCardsInputSchema>;

const QuestionCardSchema = z.object({
  questionText: z.string().describe('The verbatim text of the question.'),
  options: z.array(z.string()).describe('The verbatim list of options for the question.'),
});

const GenerateQuestionCardsOutputSchema = z.array(QuestionCardSchema).describe('An array of question cards extracted from the PDF text.');
export type GenerateQuestionCardsOutput = z.infer<typeof GenerateQuestionCardsOutputSchema>;

export async function generateQuestionCards(input: GenerateQuestionCardsInput): Promise<GenerateQuestionCardsOutput> {
  return generateQuestionCardsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuestionCardsPrompt',
  input: {schema: GenerateQuestionCardsInputSchema},
  output: {schema: GenerateQuestionCardsOutputSchema},
  prompt: `You are an expert at extracting questions and answers from exam papers.

  Given the following text extracted from a PDF exam, extract each question and its corresponding options verbatim.  The options should be listed exactly as they appear in the text.

  Text: {{{pdfText}}}
  \n
  Return a JSON array of question cards, where each card has a questionText field and an options field. The options field should be an array of strings.
  \n
  Ensure that the JSON is valid and parseable.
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
