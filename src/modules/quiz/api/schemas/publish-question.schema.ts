import z from 'zod';

export const publishQuestionSchema = z.object({ published: z.boolean() });

export type PublishQuestionRequestDto = z.infer<typeof publishQuestionSchema>;
