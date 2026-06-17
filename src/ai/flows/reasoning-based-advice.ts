'use server';

/**
 * @fileOverview An AI agent that provides reasoning-based advice to users based on their current situation and past reflections.
 *
 * - getReasoningBasedAdvice - A function that returns advice based on the user's situation and reflections.
 * - ReasoningBasedAdviceInput - The input type for the getReasoningBasedAdvice function.
 * - ReasoningBasedAdviceOutput - The return type for the getReasoningBasedAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReasoningBasedAdviceInputSchema = z.object({
  userSituation: z.string().describe('The current situation of the user.'),
  pastReflections: z.string().describe('The past reflections of the user.'),
  query: z.string().describe('The query from the user.'),
});

export type ReasoningBasedAdviceInput = z.infer<typeof ReasoningBasedAdviceInputSchema>;

const ReasoningBasedAdviceOutputSchema = z.object({
  advice: z.string().describe('The advice generated based on the user input.'),
});

export type ReasoningBasedAdviceOutput = z.infer<typeof ReasoningBasedAdviceOutputSchema>;

export async function getReasoningBasedAdvice(input: ReasoningBasedAdviceInput): Promise<ReasoningBasedAdviceOutput> {
  return reasoningBasedAdviceFlow(input);
}

const reasoningBasedAdvicePrompt = ai.definePrompt({
  name: 'reasoningBasedAdvicePrompt',
  input: {schema: ReasoningBasedAdviceInputSchema},
  output: {schema: ReasoningBasedAdviceOutputSchema},
  prompt: `You are a life coach providing personalized advice. Your responses should be short, friendly, and easy to understand.

Current Situation: {{{userSituation}}}
Past Reflections: {{{pastReflections}}}

Based on the information above, provide relevant and practical advice to the user's query. Keep it concise.

User Query: {{{query}}}`,
});

const reasoningBasedAdviceFlow = ai.defineFlow(
  {
    name: 'reasoningBasedAdviceFlow',
    inputSchema: ReasoningBasedAdviceInputSchema,
    outputSchema: ReasoningBasedAdviceOutputSchema,
  },
  async input => {
    const {output} = await reasoningBasedAdvicePrompt(input);
    return output!;
  }
);
