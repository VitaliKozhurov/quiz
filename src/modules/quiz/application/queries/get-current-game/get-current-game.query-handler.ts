import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { DomainException, DomainExceptionCode } from 'src/core/exceptions';
import { GamesQueryRepository } from '../../ports/games.query-repository';
import { GetCurrentGameQuery } from './get-current-game.query';

@QueryHandler(GetCurrentGameQuery)
export class GetCurrentGameHandler implements IQueryHandler<GetCurrentGameQuery> {
  constructor(private readonly games: GamesQueryRepository) {}

  async execute({ userId }: GetCurrentGameQuery) {
    const game = await this.games.findCurrentByUserId(userId);

    if (!game) {
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Current game not found',
      });
    }

    return game;
  }
}
