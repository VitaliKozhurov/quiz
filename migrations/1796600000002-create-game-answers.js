class CreateGameAnswers1796600000002 {
  async up(queryRunner) {
    await queryRunner.query('ALTER TABLE "pair_games" ADD "firstFinishedPlayerId" uuid');
    await queryRunner.query(`
      CREATE TABLE "pair_game_answers" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "createdAt" timestamptz NOT NULL DEFAULT now(),
        "updatedAt" timestamptz DEFAULT now(),
        "deletedAt" timestamptz,
        "version" integer NOT NULL DEFAULT 1,
        "playerId" uuid NOT NULL REFERENCES "pair_game_players"("id") ON DELETE RESTRICT,
        "gameQuestionId" uuid NOT NULL REFERENCES "pair_game_questions"("id") ON DELETE RESTRICT,
        "status" varchar NOT NULL CHECK ("status" IN ('Correct', 'Incorrect')),
        UNIQUE ("playerId", "gameQuestionId")
      )
    `);
  }

  async down(queryRunner) {
    await queryRunner.query('DROP TABLE "pair_game_answers"');
    await queryRunner.query('ALTER TABLE "pair_games" DROP COLUMN "firstFinishedPlayerId"');
  }
}

module.exports = { CreateGameAnswers1796600000002 };
