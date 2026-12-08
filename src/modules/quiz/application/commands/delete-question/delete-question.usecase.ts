import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  DomainException,
  DomainExceptionCode,
} from 'src/core/exceptions';
import { QuestionsRepository } from '../../ports/questions.repository';
import { DeleteQuestionCommand } from './delete-question.command';

@CommandHandler(DeleteQuestionCommand)
export class DeleteQuestionUseCase
  implements ICommandHandler<DeleteQuestionCommand>
{
  constructor(private readonly questionsRepository: QuestionsRepository) {}

  async execute({ id }: DeleteQuestionCommand): Promise<void> {
    const question = await this.questionsRepository.findOne(id);

    if (!question) {
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Question not found',
      });
    }

    const isDeleted = await this.questionsRepository.softDelete(id);

    if (!isDeleted) {
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Question not found',
      });
    }
  }
}
