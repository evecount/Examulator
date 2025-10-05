'use server';

/**
 * @fileOverview An AI agent that provides immediate feedback on exam questions.
 *
 * - provideImmediateFeedback - A function that provides feedback on a selected answer.
 * - ImmediateFeedbackInput - The input type for the provideImmediateFeedback function.
 * - ImmediateFeedbackOutput - The return type for the provideImmediateFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImmediateFeedbackInputSchema = z.object({
  question: z.string().describe('The question text.'),
  selectedAnswer: z.string().describe('The answer selected by the user.'),
  correctAnswer: z.string().describe('The correct answer to the question.'),
  textbookContent: z.string().describe('The content of the textbook to use as reference.'),
});
export type ImmediateFeedbackInput = z.infer<typeof ImmediateFeedbackInputSchema>;

const ImmediateFeedbackOutputSchema = z.object({
  explanation: z.string().describe('The explanation of why the selected answer is wrong and the correct answer is right, based on the textbook content.'),
});
export type ImmediateFeedbackOutput = z.infer<typeof ImmediateFeedbackOutputSchema>;

export async function provideImmediateFeedback(input: ImmediateFeedbackInput): Promise<ImmediateFeedbackOutput> {
  return provideImmediateFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'immediateFeedbackPrompt',
  input: {schema: ImmediateFeedbackInputSchema},
  output: {schema: ImmediateFeedbackOutputSchema},
  prompt: `You are an expert tutor, skilled at explaining complex topics in a clear and concise way.

You will receive a question, the user's selected answer, the correct answer, and the relevant content from a textbook.

Your task is to explain why the selected answer is wrong and why the correct answer is right, using only the information provided in the textbook content.

Question: {{{question}}}
Selected Answer: {{{selectedAnswer}}}
Correct Answer: {{{correctAnswer}}}
Textbook Content: {{{textbookContent}}}

Explanation:`,
});

const provideImmediateFeedbackFlow = ai.defineFlow(
  {
    name: 'provideImmediateFeedbackFlow',
    inputSchema: ImmediateFeedbackInputSchema,
    outputSchema: ImmediateFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
