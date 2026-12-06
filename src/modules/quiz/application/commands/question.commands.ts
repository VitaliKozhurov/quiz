import { Command, CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { QuestionInput } from '../../api/question.schemas';
import { QuestionsService } from '../questions.service';

export class CreateQuestionCommand extends Command<
  Awaited<ReturnType<QuestionsService['create']>>
> {
  constructor(public readonly input: QuestionInput) {
    super();
  }
}
@CommandHandler(CreateQuestionCommand)
export class CreateQuestionHandler implements ICommandHandler<CreateQuestionCommand> {
  constructor(private readonly questions: QuestionsService) {}
  execute({ input }: CreateQuestionCommand) {
    return this.questions.create(input);
  }
}

export class UpdateQuestionCommand extends Command<
  Awaited<ReturnType<QuestionsService['update']>>
> {
  constructor(
    public readonly id: string,
    public readonly input: QuestionInput,
  ) {
    super();
  }
}
@CommandHandler(UpdateQuestionCommand)
export class UpdateQuestionHandler implements ICommandHandler<UpdateQuestionCommand> {
  constructor(private readonly questions: QuestionsService) {}
  execute({ id, input }: UpdateQuestionCommand) {
    return this.questions.update(id, input);
  }
}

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
