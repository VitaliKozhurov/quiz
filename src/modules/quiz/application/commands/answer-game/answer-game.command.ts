export class AnswerGameCommand {
  constructor(public readonly params: { userId: string; answer: string }) {}
}
