import { Command, CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { QuestionsService } from '../questions.service';

export class PublishQuestionCommand extends Command<
  Awaited<ReturnType<QuestionsService['publish']>>
> {
  constructor(
    public readonly id: string,
    public readonly published: boolean,
  ) {
    super();
  }
}
@CommandHandler(PublishQuestionCommand)
export class PublishQuestionHandler implements ICommandHandler<PublishQuestionCommand> {
  constructor(private readonly questions: QuestionsService) {}
  execute({ id, published }: PublishQuestionCommand) {
    return this.questions.publish(id, published);
  }
}

export class DeleteQuestionCommand extends Command<
  Awaited<ReturnType<QuestionsService['delete']>>
> {
  constructor(public readonly id: string) {
    super();
  }
}
@CommandHandler(DeleteQuestionCommand)
export class DeleteQuestionHandler implements ICommandHandler<DeleteQuestionCommand> {
  constructor(private readonly questions: QuestionsService) {}
  execute({ id }: DeleteQuestionCommand) {
    return this.questions.delete(id);
  }
}
