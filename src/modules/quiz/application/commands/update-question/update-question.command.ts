import { Command } from '@nestjs/cqrs';

export type UpdateQuestionInput = {
  body: string;
  correctAnswers: string[];
};

export class UpdateQuestionCommand extends Command<void> {
  constructor(
    public readonly id: string,
    public readonly input: UpdateQuestionInput,
  ) {
    super();
  }
}
