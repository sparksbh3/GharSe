// This is a server-side file!
'use server';

/**
 * @fileOverview Provides personalized meal recommendations based on user preferences, order history, and community reviews.
 *
 * - getMealRecommendations - A function that returns meal recommendations.
 * - MealRecommendationsInput - The input type for the getMealRecommendations function.
 * - MealRecommendationsOutput - The return type for the getMealRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MealRecommendationsInputSchema = z.object({
  dietaryPreferences: z
    .string()
    .describe('User specified dietary preferences, e.g., vegetarian, vegan, gluten-free.'),
  pastOrderHistory: z
    .string()
    .describe(
      'A summary of the users past orders, including the meals they ordered and the ratings they gave them.'
    ),
  communityReviews: z
    .string()
    .describe('A summary of recent community reviews for various meals.'),
  enableAiRecommendations: z
    .boolean()
    .describe(
      'Whether or not the user wants to receive AI-powered recommendations.'
    )
    .optional(),
});
export type MealRecommendationsInput = z.infer<typeof MealRecommendationsInputSchema>;

const MealRecommendationsOutputSchema = z.object({
  mealRecommendations: z
    .string()
    .describe('A list of meal recommendations tailored to the user.'),
});
export type MealRecommendationsOutput = z.infer<typeof MealRecommendationsOutputSchema>;

export async function getMealRecommendations(
  input: MealRecommendationsInput
): Promise<MealRecommendationsOutput> {
  return mealRecommendationsFlow(input);
}

const mealRecommendationsPrompt = ai.definePrompt({
  name: 'mealRecommendationsPrompt',
  input: {schema: MealRecommendationsInputSchema},
  output: {schema: MealRecommendationsOutputSchema},
  prompt: `You are a meal recommendation expert.

Based on the following information, provide personalized meal recommendations to the user.

Dietary Preferences: {{{dietaryPreferences}}}
Past Order History: {{{pastOrderHistory}}}
Community Reviews: {{{communityReviews}}}

Please provide meal options that align with the users preferences and are highly rated by the community.

Consider the user's dietary restrictions and suggest meals that they are likely to enjoy.

Output meal recommendations in a concise list.
`,
});

const mealRecommendationsFlow = ai.defineFlow(
  {name: 'mealRecommendationsFlow', inputSchema: MealRecommendationsInputSchema, outputSchema: MealRecommendationsOutputSchema},
  async input => {
    if (!input.enableAiRecommendations) {
      return {
        mealRecommendations: 'AI-powered recommendations are disabled.',
      };
    }

    const {output} = await mealRecommendationsPrompt(input);
    return output!;
  }
);
