// use server'

/**
 * @fileOverview Generates fun and clear sound associations for each letter using generative AI.
 *
 * - generateSoundAssociation - A function that generates sound associations for a given letter.
 * - GenerateSoundAssociationInput - The input type for the generateSoundAssociation function.
 * - GenerateSoundAssociationOutput - The return type for the generateSoundAssociation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSoundAssociationInputSchema = z.object({
  letter: z.string().describe('The letter for which to generate sound associations.'),
});
export type GenerateSoundAssociationInput = z.infer<typeof GenerateSoundAssociationInputSchema>;

const GenerateSoundAssociationOutputSchema = z.object({
  soundAssociations: z.array(z.string()).describe('An array of sound associations for the given letter.'),
});
export type GenerateSoundAssociationOutput = z.infer<typeof GenerateSoundAssociationOutputSchema>;

export async function generateSoundAssociation(input: GenerateSoundAssociationInput): Promise<GenerateSoundAssociationOutput> {
  return generateSoundAssociationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSoundAssociationPrompt',
  input: {schema: GenerateSoundAssociationInputSchema},
  output: {schema: GenerateSoundAssociationOutputSchema},
  prompt: `You are a helpful AI assistant that generates sound associations for letters, tailored for young learners.

  Generate a list of sound associations (words or onomatopoeia) for the letter: {{{letter}}}.
  The sound associations should be clear, easy to understand, and fun for children.
  Provide at least 3 sound associations.
  Format your output as a JSON array of strings.
  `,
});

const generateSoundAssociationFlow = ai.defineFlow(
  {
    name: 'generateSoundAssociationFlow',
    inputSchema: GenerateSoundAssociationInputSchema,
    outputSchema: GenerateSoundAssociationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
