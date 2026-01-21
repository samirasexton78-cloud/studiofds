// use server'

/**
 * @fileOverview An AI agent that suggests a personalized itinerary based on a simulated biometric profile.
 *
 * - aiMessagePersonalizedItinerary - A function that generates a personalized itinerary suggestion.
 * - AIMessagePersonalizedItineraryInput - The input type for the aiMessagePersonalizedItinerary function.
 * - AIMessagePersonalizedItineraryOutput - The return type for the aiMessagePersonalizedItinerary function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIMessagePersonalizedItineraryInputSchema = z.object({
  biometricProfile: z
    .string()
    .describe('A simulated biometric profile of the user.'),
});
export type AIMessagePersonalizedItineraryInput = z.infer<
  typeof AIMessagePersonalizedItineraryInputSchema
>;

const AIMessagePersonalizedItineraryOutputSchema = z.object({
  itinerarySuggestion: z
    .string()
    .describe('A personalized itinerary suggestion based on the biometric profile.'),
});
export type AIMessagePersonalizedItineraryOutput = z.infer<
  typeof AIMessagePersonalizedItineraryOutputSchema
>;

export async function aiMessagePersonalizedItinerary(
  input: AIMessagePersonalizedItineraryInput
): Promise<AIMessagePersonalizedItineraryOutput> {
  return aiMessagePersonalizedItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiMessagePersonalizedItineraryPrompt',
  input: {schema: AIMessagePersonalizedItineraryInputSchema},
  output: {schema: AIMessagePersonalizedItineraryOutputSchema},
  prompt: `You are a travel expert AI assistant that generates personalized itinerary suggestions based on user biometric profiles.

  Analyze the following biometric profile and suggest a personalized itinerary. Be brief.

  Biometric Profile: {{{biometricProfile}}}`,
});

const aiMessagePersonalizedItineraryFlow = ai.defineFlow(
  {
    name: 'aiMessagePersonalizedItineraryFlow',
    inputSchema: AIMessagePersonalizedItineraryInputSchema,
    outputSchema: AIMessagePersonalizedItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
