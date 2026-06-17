'use server';
/**
 * @fileOverview An AI agent that generates a motivational image based on a text prompt.
 *
 * - generateMotivationalImage - A function that generates an image.
 * - GenerateMotivationalImageInput - The input type for the generateMotivationalImage function.
 * - GenerateMotivationalImageOutput - The return type for the generateMotivationalImage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMotivationalImageInputSchema = z.object({
  prompt: z.string().describe('A prompt to generate a motivational image.'),
});
export type GenerateMotivationalImageInput = z.infer<typeof GenerateMotivationalImageInputSchema>;

const GenerateMotivationalImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GenerateMotivationalImageOutput = z.infer<typeof GenerateMotivationalImageOutputSchema>;

export async function generateMotivationalImage(
  input: GenerateMotivationalImageInput
): Promise<GenerateMotivationalImageOutput> {
  return generateMotivationalImageFlow(input);
}

const generateMotivationalImageFlow = ai.defineFlow(
  {
    name: 'generateMotivationalImageFlow',
    inputSchema: GenerateMotivationalImageInputSchema,
    outputSchema: GenerateMotivationalImageOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a visually appealing, inspiring, and artistic image that represents the following goal or concept: "${input.prompt}". The image should be motivational and symbolic. Avoid text.`,
      config: {
        aspectRatio: '16:9',
      }
    });

    if (!media.url) {
      throw new Error('Image generation failed.');
    }

    return {
      imageUrl: media.url,
    };
  }
);
