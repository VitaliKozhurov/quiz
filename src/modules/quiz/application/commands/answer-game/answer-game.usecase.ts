import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { GameAnswersRepository } from '../../ports/game-answers.repository';
import { AnswerGameCommand } from './answer-game.command';

@CommandHandler(AnswerGameCommand)
export class AnswerGameUseCase implements ICommandHandler<AnswerGameCommand> {
  constructor(private readonly answers: GameAnswersRepository) {}

  execute({ params }: AnswerGameCommand) {
    return this.answers.submit(params.userId, params.answer);
  }
}
