'use server';
/**
 * @fileOverview An AI agent that generates a personalized study plan for a student.
 *
 * - generateStudyPlan - A function that returns a weekly study timetable.
 * - GenerateStudyPlanInput - The input type for the generateStudyPlan function.
 * - GenerateStudyPlanOutput - The return type for the generateStudyPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateStudyPlanInputSchema = z.object({
  subjects: z.string().describe('The subjects the user needs to study.'),
  studyHours: z.string().describe('The number of hours the user can study per day.'),
});
export type GenerateStudyPlanInput = z.infer<typeof GenerateStudyPlanInputSchema>;

const StudyPlanWeekSchema = z.object({
  week: z.string().describe('The week number, e.g., "Week 1".'),
  plan: z.string().describe('A detailed study plan for that week, covering subjects and topics.'),
});

const GenerateStudyPlanOutputSchema = z.object({
  title: z.string().describe('A suitable title for the generated study plan.'),
  timetable: z.array(StudyPlanWeekSchema).describe('A weekly breakdown of the study plan.'),
});
export type GenerateStudyPlanOutput = z.infer<typeof GenerateStudyPlanOutputSchema>;

export async function generateStudyPlan(input: GenerateStudyPlanInput): Promise<GenerateStudyPlanOutput> {
  return generateStudyPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudyPlanPrompt',
  input: { schema: GenerateStudyPlanInputSchema },
  output: { schema: GenerateStudyPlanOutputSchema },
  prompt: `You are an academic advisor who creates personalized study plans for students.

Based on the user's subjects and daily study hours, generate a clear, actionable weekly study timetable.

User's Subjects: {{{subjects}}}
Daily Study Hours: {{{studyHours}}}

Generate a title for the study plan and a weekly timetable.`,
});

const generateStudyPlanFlow = ai.defineFlow(
  {
    name: 'generateStudyPlanFlow',
    inputSchema: GenerateStudyPlanInputSchema,
    outputSchema: GenerateStudyPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
