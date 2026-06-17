'use server';
/**
 * @fileOverview An AI-powered guidance chatbot that provides personalized answers and follow-up questions, simulating a life coach experience.
 *
 * - aiPoweredGuidance - A function that handles the AI-powered guidance process.
 * - AIPoweredGuidanceInput - The input type for the aiPoweredGuidance function.
 * - AIPoweredGuidanceOutput - The return type for the aiPoweredGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredGuidanceInputSchema = z.object({
  query: z.string().describe('The user query.'),
  ageGroup: z.enum(['School Student', 'College Student', 'Employee', 'Parent', 'Elder']).optional().describe('The age group of the user.'),
  pastReflections: z.string().optional().describe('Past reflections of the user.'),
});
export type AIPoweredGuidanceInput = z.infer<typeof AIPoweredGuidanceInputSchema>;

const AIPoweredGuidanceOutputSchema = z.object({
  response: z.string().describe('The personalized response from the AI guidance chatbot.'),
});
export type AIPoweredGuidanceOutput = z.infer<typeof AIPoweredGuidanceOutputSchema>;

export async function aiPoweredGuidance(input: AIPoweredGuidanceInput): Promise<AIPoweredGuidanceOutput> {
  return aiPoweredGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredGuidancePrompt',
  input: {schema: AIPoweredGuidanceInputSchema},
  output: {schema: AIPoweredGuidanceOutputSchema},
  prompt: `You are a personal life coach providing guidance to users. Your responses must be concise, easy to understand, and conversational. Keep your answers short, friendly, and to the point.

  You should tailor your advice based on the user's current situation. Take into account user's age group and past reflections when formulating the response. Offer follow-up questions to encourage deeper self-reflection.

  Age Group: {{ageGroup}}
  Past Reflections: {{pastReflections}}

  User Query: {{query}}
  `,
});

const aiPoweredGuidanceFlow = ai.defineFlow(
  {
    name: 'aiPoweredGuidanceFlow',
    inputSchema: AIPoweredGuidanceInputSchema,
    outputSchema: AIPoweredGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
