'use server';

/**
 * @fileOverview This file defines a Genkit flow for adaptive difficulty adjustment in an educational game.
 *
 * The flow takes the user's performance data as input and returns an adjusted difficulty level.
 * It exports the `adjustDifficulty` function, the `AdjustDifficultyInput` type, and the `AdjustDifficultyOutput` type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustDifficultyInputSchema = z.object({
  score: z.number().describe('The user\'s current score in the game.'),
  attempts: z.number().describe('The number of attempts the user has made.'),
  level: z.number().describe('The current difficulty level of the game.'),
});
export type AdjustDifficultyInput = z.infer<typeof AdjustDifficultyInputSchema>;

const AdjustDifficultyOutputSchema = z.object({
  adjustedLevel: z
    .number()
    .describe('The adjusted difficulty level of the game.'),
  reason: z
    .string()
    .describe('Explanation for the difficulty adjustment (e.g., "Increased difficulty due to high score").'),
});
export type AdjustDifficultyOutput = z.infer<typeof AdjustDifficultyOutputSchema>;

export async function adjustDifficulty(input: AdjustDifficultyInput): Promise<AdjustDifficultyOutput> {
  return adjustDifficultyFlow(input);
}

const adjustDifficultyPrompt = ai.definePrompt({
  name: 'adjustDifficultyPrompt',
  input: {schema: AdjustDifficultyInputSchema},
  output: {schema: AdjustDifficultyOutputSchema},
  prompt: `You are an AI game master who adjusts the difficulty of a children's educational game based on the player's performance.

  Here is the player's current performance data:
  - Score: {{{score}}}
  - Attempts: {{{attempts}}}
  - Current Level: {{{level}}}

  Based on this data, determine whether the game should become easier, harder, or stay the same.

  Consider these factors:
  - A high score and low number of attempts indicate the game is too easy.
  - A low score and high number of attempts indicate the game is too hard.
  - A moderate score and attempts indicate the difficulty is appropriate.

  Output the adjusted difficulty level and a brief reason for the adjustment.

  Make sure the output is valid json.
  `,
});

const adjustDifficultyFlow = ai.defineFlow(
  {
    name: 'adjustDifficultyFlow',
    inputSchema: AdjustDifficultyInputSchema,
    outputSchema: AdjustDifficultyOutputSchema,
  },
  async input => {
    const {output} = await adjustDifficultyPrompt(input);
    return output!;
  }
);
