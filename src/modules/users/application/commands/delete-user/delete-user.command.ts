import { Command } from '@nestjs/cqrs';

export class DeleteUserCommand extends Command<boolean> {
  constructor(public userId: string) {
    super();
  }
}
