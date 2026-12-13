import z from 'zod';

export const answerInputSchema = z.object({
  answer: z.string().trim().min(1),
});

export type AnswerInputRequestDto = z.infer<typeof answerInputSchema>;
