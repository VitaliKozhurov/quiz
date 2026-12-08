import { Command } from '@nestjs/cqrs';

export type PublishQuestionInput = {
  published: boolean;
};

export class PublishQuestionCommand extends Command<void> {
  constructor(
    public readonly id: string,
    public readonly input: PublishQuestionInput,
  ) {
    super();
  }
}
