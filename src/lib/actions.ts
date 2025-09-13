
'use server';

import { generateSoundAssociation, GenerateSoundAssociationInput } from "@/ai/flows/generative-sound-associations";
import { adjustDifficulty, AdjustDifficultyInput } from "@/ai/flows/adaptive-difficulty-adjustment";

export async function getSoundAssociations(input: GenerateSoundAssociationInput) {
    return await generateSoundAssociation(input);
}

export async function getNewDifficulty(input: AdjustDifficultyInput) {
    return await adjustDifficulty(input);
}
