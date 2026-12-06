import z from 'zod';

export const questionInputSchema = z.object({
  body: z.string().min(10).max(500),
  correctAnswers: z.array(z.string().trim().min(1)),
});

export type QuestionInputRequestDto = z.infer<typeof questionInputSchema>;
