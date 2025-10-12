'use server';
/**
 * @fileOverview Creates a personalized skincare routine based on user input.
 *
 * - personalizedSkincareRoutine - A function that generates a personalized skincare routine.
 * - PersonalizedSkincareRoutineInput - The input type for the personalizedSkincareRoutine function.
 * - PersonalizedSkincareRoutineOutput - The return type for the personalizedSkincareRoutine function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSkincareRoutineInputSchema = z.object({
  skinType: z
    .string()
    .describe("The user's skin type (e.g., oily, dry, combination, sensitive)."),
  lifestyle: z.string().describe("Description of the user's lifestyle and daily habits."),
  concerns: z
    .string()
    .describe('Specific skin concerns the user has (e.g., acne, wrinkles, dryness).'),
  timeOfDay: z
    .string()
    .describe('The time of day for the routine (morning, evening, or both).'),
});
export type PersonalizedSkincareRoutineInput = z.infer<
  typeof PersonalizedSkincareRoutineInputSchema
>;

const PersonalizedSkincareRoutineOutputSchema = z.object({
  routine: z.string().describe('A personalized daily skincare routine.'),
  reminders: z.string().describe('Suggested reminders for the skincare routine.'),
});
export type PersonalizedSkincareRoutineOutput = z.infer<
  typeof PersonalizedSkincareRoutineOutputSchema
>;

export async function personalizedSkincareRoutine(
  input: PersonalizedSkincareRoutineInput
): Promise<PersonalizedSkincareRoutineOutput> {
  return personalizedSkincareRoutineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSkincareRoutinePrompt',
  input: {schema: PersonalizedSkincareRoutineInputSchema},
  output: {schema: PersonalizedSkincareRoutineOutputSchema},
  prompt: `You are a skincare expert. Based on the following information, create a personalized daily skincare routine and suggest reminders for the user.

Skin Type: {{{skinType}}}
Lifestyle: {{{lifestyle}}}
Concerns: {{{concerns}}}
Time of Day: {{{timeOfDay}}}

Routine: A personalized daily skincare routine.
Reminders: Suggested reminders for the skincare routine.`,
});

const personalizedSkincareRoutineFlow = ai.defineFlow(
  {
    name: 'personalizedSkincareRoutineFlow',
    inputSchema: PersonalizedSkincareRoutineInputSchema,
    outputSchema: PersonalizedSkincareRoutineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
