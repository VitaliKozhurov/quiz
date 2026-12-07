import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  BadRequestDomainException,
  DomainException,
  DomainExceptionCode,
} from 'src/core/exceptions';
import { QuestionsRepository } from '../../ports/questions.repository';
import { UpdateQuestionCommand } from './update-question.command';

@CommandHandler(UpdateQuestionCommand)
export class UpdateQuestionUseCase implements ICommandHandler<UpdateQuestionCommand> {
  constructor(private readonly questionsRepository: QuestionsRepository) {}

  async execute({ id, input }: UpdateQuestionCommand): Promise<void> {
    const question = await this.questionsRepository.findOne(id);

    if (!question) {
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Question not found',
      });
    }

    if (question.published) {
      throw new BadRequestDomainException([
        { field: 'published', message: 'Published questions cannot be edited' },
      ]);
    }

    const isUpdated = await this.questionsRepository.update(id, input);

    if (!isUpdated) {
      const question = await this.questionsRepository.findOne(id);

      if (!question) {
        throw new DomainException({
          code: DomainExceptionCode.NOT_FOUND_ERROR,
          message: 'Question not found',
        });
      }

      throw new BadRequestDomainException([
        { field: 'published', message: 'Published questions cannot be edited' },
      ]);
    }
  }
}
