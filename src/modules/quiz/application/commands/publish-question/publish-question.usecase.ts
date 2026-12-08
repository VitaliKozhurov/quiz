import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  BadRequestDomainException,
  DomainException,
  DomainExceptionCode,
} from 'src/core/exceptions';
import { QuestionsRepository } from '../../ports/questions.repository';
import { PublishQuestionCommand } from './publish-question.command';

@CommandHandler(PublishQuestionCommand)
export class PublishQuestionUseCase implements ICommandHandler<PublishQuestionCommand> {
  constructor(private readonly questionsRepository: QuestionsRepository) {}

  async execute({ id, input }: PublishQuestionCommand): Promise<void> {
    const question = await this.questionsRepository.findOne(id);

    if (!question) {
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Question not found',
      });
    }

    if (input.published && question.correctAnswers.length === 0) {
      throw new BadRequestDomainException([
        {
          field: 'correctAnswers',
          message: 'Question must have correct answers',
        },
      ]);
    }

    const isPublished = await this.questionsRepository.updatePublishState(
      id,
      input.published,
    );

    if (!isPublished) {
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Question not found',
      });
    }
  }
}
