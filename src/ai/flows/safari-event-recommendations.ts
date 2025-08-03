// The directive tells the Next.js runtime that the code in this file should be executed on the server-side.
'use server';

/**
 * @fileOverview Provides personalized recommendations for safaris and events based on user interests and preferences.
 *
 * - safariEventRecommendations - A function that takes user preferences and returns personalized recommendations.
 * - SafariEventRecommendationsInput - The input type for the safariEventRecommendations function.
 * - SafariEventRecommendationsOutput - The return type for the safariEventRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SafariEventRecommendationsInputSchema = z.object({
  interests: z
    .string()
    .describe('A comma-separated list of user interests, such as wildlife, hiking, culture, or adventure.'),
  budget: z.number().describe('The user\u2019s budget for the safari or event in USD.'),
  locationPreferences: z
    .string()
    .describe('The user\u2019s preferred locations, such as specific countries or regions.'),
  duration: z
    .string()
    .describe('The preferred duration of the safari or event, e.g., a day, a weekend, or a week.'),
});
export type SafariEventRecommendationsInput = z.infer<typeof SafariEventRecommendationsInputSchema>;

const SafariEventRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      name: z.string().describe('The name of the safari or event.'),
      description: z.string().describe('A brief description of the safari or event.'),
      location: z.string().describe('The location of the safari or event.'),
      price: z.number().describe('The price of the safari or event in USD.'),
      duration: z.string().describe('The duration of the safari or event.'),
      category: z.string().describe('The category of the safari or event (e.g., wildlife safari, cultural tour, adventure event).'),
    })
  ).describe('A list of personalized safari and event recommendations.'),
});
export type SafariEventRecommendationsOutput = z.infer<typeof SafariEventRecommendationsOutputSchema>;

export async function safariEventRecommendations(input: SafariEventRecommendationsInput): Promise<SafariEventRecommendationsOutput> {
  return safariEventRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'safariEventRecommendationsPrompt',
  input: {schema: SafariEventRecommendationsInputSchema},
  output: {schema: SafariEventRecommendationsOutputSchema},
  prompt: `You are an expert safari and event planner. Based on the user's interests, budget, location preferences, and preferred duration, provide personalized recommendations for safaris and events.

User Interests: {{{interests}}}
Budget: {{{budget}}} USD
Location Preferences: {{{locationPreferences}}}
Duration: {{{duration}}}

Provide a list of recommendations, including the name, description, location, price, duration and category for each safari or event. Format the output as a JSON array of safari and event objects. Make sure the price is in USD.`,
});

const safariEventRecommendationsFlow = ai.defineFlow(
  {
    name: 'safariEventRecommendationsFlow',
    inputSchema: SafariEventRecommendationsInputSchema,
    outputSchema: SafariEventRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
