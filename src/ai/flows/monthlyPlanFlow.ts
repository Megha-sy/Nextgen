
'use server';
/**
 * @fileOverview An AI flow for generating a monthly study plan.
 *
 * - generateMonthlyPlan - A function that creates a study plan.
 */

import {ai} from '@/ai/genkit';
import { MonthlyPlanInputSchema, MonthlyPlanOutputSchema, type MonthlyPlanInput, type MonthlyPlanOutput } from '@/lib/types';


const prompt = ai.definePrompt({
  name: 'monthlyPlanPrompt',
  input: {schema: MonthlyPlanInputSchema},
  output: {schema: MonthlyPlanOutputSchema},
  prompt: `You are an expert academic planner. Your task is to create a list of key topics a student should cover for a specific subject and month.

Student's Standard: {{{standard}}}
Subject: {{{subject}}}
Month: {{{month}}}

Based on the subject and standard, generate a list of key topics that should be covered during the specified month.
- Break down larger concepts into smaller, manageable topics.
- The output should be just a list of topic names.
- Ensure the topics are logically ordered for a study plan.
- Do not add any introductory text, just the list of topics.`,
});

const monthlyPlanFlow = ai.defineFlow(
  {
    name: 'monthlyPlanFlow',
    inputSchema: MonthlyPlanInputSchema,
    outputSchema: MonthlyPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function generateMonthlyPlan(input: MonthlyPlanInput): Promise<MonthlyPlanOutput> {
  return monthlyPlanFlow(input);
}
