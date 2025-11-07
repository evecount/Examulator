
'use server';
/**
 * @fileOverview A flow for generating practice exam questions.
 *
 * - generateQuestion - A function that generates a single multiple-choice question.
 * - GenerateQuestionInput - The input type for the generateQuestion function.
 * - AIGeneratedQuestion - The output type (defined in `types.ts`).
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { AIGeneratedQuestion } from '@/lib/types';

const GenerateQuestionInputSchema = z.object({
  topic: z.string().describe('The specific topic for the question (e.g., "Fit and Proper Test", "CPF LIFE Escalating Plan").'),
  textbookContent: z.string().describe('A large excerpt from the relevant textbook to use as the source of truth, which may also contain user-selected chapters to focus on.'),
  examId: z.string().describe('The ID of the exam (e.g., "res5", "m9a") to tailor the question style.'),
});
export type GenerateQuestionInput = z.infer<typeof GenerateQuestionInputSchema>;

const AIGeneratedQuestionSchema = z.object({
  questionText: z.string().describe('The main text of the multiple-choice question.'),
  options: z.array(z.object({
    text: z.string().describe('The text for a single multiple-choice option.'),
    isCorrect: z.boolean().describe('Whether this option is the correct answer.'),
    explanation: z.string().describe('A detailed explanation for why this option is either correct or incorrect. This is the most important part.'),
  })).length(4).describe('An array of 4 multiple-choice options.'),
});


export async function generateQuestion(input: GenerateQuestionInput): Promise<AIGeneratedQuestion> {
  return generateQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuestionPrompt',
  input: { schema: GenerateQuestionInputSchema },
  output: { schema: AIGeneratedQuestionSchema },
  prompt: `You are an expert exam creator for Singapore's financial advisory exams (like RES5, M9, M9A, HI). Your task is to generate one challenging, high-quality multiple-choice question based on the provided topic and textbook content.

The question must be in the style of the specified examId.

If the user has specified weak chapters, prioritize generating a question from those topics.

The most important part is the explanation for EACH option. For the correct answer, explain WHY it is correct. For the three incorrect answers, explain CLEARLY and concisely why they are wrong. The explanations must be educational.

Use the following textbook content as your absolute source of truth:
---
{{textbookContent}}
---

Generate a question about the topic: "{{topic}}".
`,
});

const generateQuestionFlow = ai.defineFlow(
  {
    name: 'generateQuestionFlow',
    inputSchema: GenerateQuestionInputSchema,
    outputSchema: AIGeneratedQuestionSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate question.');
    }
    return output;
  }
);
