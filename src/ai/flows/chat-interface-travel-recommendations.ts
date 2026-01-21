// use server'

/**
 * @fileOverview A travel recommendation AI agent for the chat interface.
 *
 * - getTravelRecommendation - A function that handles the travel recommendation process.
 * - TravelRecommendationInput - The input type for the getTravelRecommendation function.
 * - TravelRecommendationOutput - The return type for the getTravelRecommendation function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TravelRecommendationInputSchema = z.object({
  query: z.string().describe('The user query about destinations.'),
});
export type TravelRecommendationInput = z.infer<typeof TravelRecommendationInputSchema>;

const TravelRecommendationOutputSchema = z.object({
  recommendation: z.string().describe('The travel recommendation based on the query.'),
});
export type TravelRecommendationOutput = z.infer<typeof TravelRecommendationOutputSchema>;

export async function getTravelRecommendation(input: TravelRecommendationInput): Promise<TravelRecommendationOutput> {
  return travelRecommendationFlow(input);
}

const travelRecommendationPrompt = ai.definePrompt({
  name: 'travelRecommendationPrompt',
  input: {schema: TravelRecommendationInputSchema},
  output: {schema: TravelRecommendationOutputSchema},
  prompt: `You are a travel assistant providing recommendations based on user queries.

  Query: {{{query}}}
  `,
});

const travelRecommendationFlow = ai.defineFlow(
  {
    name: 'travelRecommendationFlow',
    inputSchema: TravelRecommendationInputSchema,
    outputSchema: TravelRecommendationOutputSchema,
  },
  async input => {
    const {output} = await travelRecommendationPrompt(input);
    return output!;
  }
);
