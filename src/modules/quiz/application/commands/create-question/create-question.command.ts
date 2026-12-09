import { Command } from '@nestjs/cqrs';

export type CreateQuestionInput = {
  body: string;
  correctAnswers: string[];
};

export type CreateQuestionReadModel = {
  id: string;
  body: string;
  correctAnswers: string[];
  published: boolean;
  createdAt: Date;
  updatedAt: Date | null;
};

export class CreateQuestionCommand extends Command<CreateQuestionReadModel> {
  constructor(public input: CreateQuestionInput) {
    super();
  }
}
