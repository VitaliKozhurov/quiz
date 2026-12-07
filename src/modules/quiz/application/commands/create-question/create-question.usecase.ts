import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  CreateQuestionCommand,
  CreateQuestionReadModel,
} from './create-question.command';
import { QuestionEntity } from '../../../domain/question.entity';
import { QuestionsRepository } from '../../ports/questions.repository';

@CommandHandler(CreateQuestionCommand)
export class CreateQuestionUseCase implements ICommandHandler<CreateQuestionCommand> {
  constructor(private readonly questionsRepository: QuestionsRepository) {}
  async execute({
    input,
  }: CreateQuestionCommand): Promise<CreateQuestionReadModel> {
    const { question } = QuestionEntity.createQuestion(input);

    const savedQuestion = await this.questionsRepository.save(question);

    return {
      id: savedQuestion.id,
      body: savedQuestion.body,
      correctAnswers: savedQuestion.correctAnswers,
      published: savedQuestion.published,
      createdAt: savedQuestion.createdAt,
      updatedAt: savedQuestion.updatedAt,
    };
  }
}
