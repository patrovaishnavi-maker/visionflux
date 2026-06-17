'use server';
/**
 * @fileOverview An AI agent that generates a personalized skill path for a user based on their degree and interests.
 *
 * - generateSkillPath - A function that returns a step-by-step skill path.
 * - GenerateSkillPathInput - The input type for the generateSkillPath function.
 * - GenerateSkillPathOutput - The return type for the generateSkillPath function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateSkillPathInputSchema = z.object({
  degree: z.string().describe("The user's college degree or field of study."),
  interest: z.string().describe('The user\'s career interests, like "AI", "Web Development", or "Data Science".'),
});
export type GenerateSkillPathInput = z.infer<typeof GenerateSkillPathInputSchema>;

const SkillPathStepSchema = z.object({
  title: z.string().describe('The concise title of this step in the learning path.'),
  content: z.string().describe('A detailed paragraph explaining what to learn or do in this step. Include examples of resources.'),
});

const GenerateSkillPathOutputSchema = z.object({
  title: z.string().describe('A clear and inspiring title for the skill path, e.g., "Skill Path: AI & Machine Learning Engineer".'),
  steps: z.array(SkillPathStepSchema).describe('An array of 4-5 steps to follow to achieve the skill.'),
});
export type GenerateSkillPathOutput = z.infer<typeof GenerateSkillPathOutputSchema>;

export async function generateSkillPath(input: GenerateSkillPathInput): Promise<GenerateSkillPathOutput> {
  return generateSkillPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSkillPathPrompt',
  input: { schema: GenerateSkillPathInputSchema },
  output: { schema: GenerateSkillPathOutputSchema },
  prompt: `You are a career counselor who creates personalized, step-by-step skill-building roadmaps for college students.

Based on the user's degree and interests, generate a clear, actionable skill path with 4-5 steps. Each step should have a title and a descriptive content paragraph.

User's Degree: {{{degree}}}
User's Interests: {{{interest}}}

Generate a title for the overall skill path and the specific steps.`,
});

const generateSkillPathFlow = ai.defineFlow(
  {
    name: 'generateSkillPathFlow',
    inputSchema: GenerateSkillPathInputSchema,
    outputSchema: GenerateSkillPathOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
