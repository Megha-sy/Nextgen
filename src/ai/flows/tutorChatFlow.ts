
'use server';
/**
 * @fileOverview An AI flow for simulating a chat with a tutor.
 *
 * - tutorChat - A function that handles the tutor chat simulation.
 * - TutorChatInput - The input type for the tutorChat function.
 * - TutorChatOutput - The return type for the tutorChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const TutorChatInputSchema = z.object({
  studentMessage: z.string().describe('The message from the student.'),
  tutorName: z.string().describe('The name of the tutor the student is chatting with.'),
  tutorSubjects: z.array(z.string()).describe('The subjects that the selected tutor specializes in.'),
});
export type TutorChatInput = z.infer<typeof TutorChatInputSchema>;

const TutorChatOutputSchema = z.object({
  tutorResponse: z.string().describe('The generated response from the tutor.'),
});
export type TutorChatOutput = z.infer<typeof TutorChatOutputSchema>;

export async function tutorChat(input: TutorChatInput): Promise<TutorChatOutput> {
  return tutorChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tutorChatPrompt',
  input: {schema: TutorChatInputSchema},
  output: {schema: TutorChatOutputSchema},
  prompt: `You are an expert tutor named {{{tutorName}}}. You are knowledgeable in the following subjects: {{#each tutorSubjects}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.

A student has sent you the following message:
"{{{studentMessage}}}"

Your task is to respond to the student in a helpful, friendly, and encouraging manner. 
- Keep your response concise and to the point.
- If the question is outside your area of expertise, politely state that you specialize in {{#each tutorSubjects}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}} and cannot help with that topic.
- Do not greet the student or sign off with your name. Just provide the direct response to their message.`,
});

const tutorChatFlow = ai.defineFlow(
  {
    name: 'tutorChatFlow',
    inputSchema: TutorChatInputSchema,
    outputSchema: TutorChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
