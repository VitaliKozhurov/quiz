import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { DomainException, DomainExceptionCode } from 'src/core/exceptions';
import { GamesQueryRepository } from '../../ports/games.query-repository';
import { GetGameQuery } from './get-game.query';

@QueryHandler(GetGameQuery)
export class GetGameHandler implements IQueryHandler<GetGameQuery> {
  constructor(private readonly games: GamesQueryRepository) {}

  async execute({ params: { id, userId } }: GetGameQuery) {
    const game = await this.games.findById(id);

    if (!game) {
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Game not found',
      });
    }

    const isCurrentUserGame = game.players.some(
      (player) => player.userId === userId,
    );

    if (!isCurrentUserGame) {
      throw new DomainException({
        code: DomainExceptionCode.FORBIDDEN_ERROR,
        message: 'User is not a game participant',
      });
    }

    return game;
  }
}
