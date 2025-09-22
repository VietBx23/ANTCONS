// src/ai/flows/ai-project-visualization.ts
'use server';

/**
 * @fileOverview AI-powered project visualization flow.
 *
 * - visualizeProject - A function that takes project plans and specifications as input and returns a visualization of the completed project.
 * - VisualizeProjectInput - The input type for the visualizeProject function.
 * - VisualizeProjectOutput - The return type for the visualizeProject function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import * as fs from 'fs';

const VisualizeProjectInputSchema = z.object({
  projectPlanDataUri: z
    .string()
    .describe(
      "The project plans and specifications, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  projectDescription: z.string().describe('A description of the desired project.'),
});
export type VisualizeProjectInput = z.infer<typeof VisualizeProjectInputSchema>;

const VisualizeProjectOutputSchema = z.object({
  visualization: z.object({
    imageUrl: z.string().describe('A URL of the generated image.'),
  }),
});
export type VisualizeProjectOutput = z.infer<typeof VisualizeProjectOutputSchema>;

export async function visualizeProject(input: VisualizeProjectInput): Promise<VisualizeProjectOutput> {
  return visualizeProjectFlow(input);
}

const prompt = ai.definePrompt({
  name: 'visualizeProjectPrompt',
  input: {schema: VisualizeProjectInputSchema},
  output: {schema: VisualizeProjectOutputSchema},
  prompt: `You are an expert in visualizing construction projects based on provided plans and specifications.

  Based on the project plans and specifications, create a visualization of the completed project.
  Pay close attention to the details in the description to ensure the visualization accurately reflects the desired outcome.

  Project Description: {{{projectDescription}}}
  Project Plans: {{media url=projectPlanDataUri}}
  `,
});

const visualizeProjectFlow = ai.defineFlow(
  {
    name: 'visualizeProjectFlow',
    inputSchema: VisualizeProjectInputSchema,
    outputSchema: VisualizeProjectOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.projectPlanDataUri}},
        {text: input.projectDescription + ' visualize completed project'},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });
    return {
      visualization: {imageUrl: media.url!},
    };
  }
);
