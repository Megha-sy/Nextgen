import { z } from 'zod';

// Types for Monthly Plan Generator
export const TopicSchema = z.object({
    topicName: z.string().describe("The name of the topic to be studied."),
});
export type Topic = z.infer<typeof TopicSchema>;

export const MonthlyPlanInputSchema = z.object({
  subject: z.string().describe('The subject for which to generate a study plan.'),
  standard: z.string().describe('The student\'s grade or standard (e.g., "10th", "12th").'),
  month: z.string().describe('The month for the plan (e.g., "August 2024").'),
});
export type MonthlyPlanInput = z.infer<typeof MonthlyPlanInputSchema>;

export const MonthlyPlanOutputSchema = z.object({
  topics: z.array(TopicSchema).describe('A list of topics to study for the month.'),
});
export type MonthlyPlanOutput = z.infer<typeof MonthlyPlanOutputSchema>;

// Types for Subscriptions
export interface PurchasedSubjectInfo {
    id: number;
    purchaseDate: string;
    expiryDate: string;
    tutor?: string;
    pricePaid: number;
    durationInMonths: number;
}
