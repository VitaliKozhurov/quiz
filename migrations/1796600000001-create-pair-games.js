class CreatePairGames1796600000001 {
  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TABLE "pair_games" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "createdAt" timestamptz NOT NULL DEFAULT now(),
        "updatedAt" timestamptz DEFAULT now(),
        "deletedAt" timestamptz,
        "version" integer NOT NULL DEFAULT 1,
        "status" varchar NOT NULL DEFAULT 'PendingSecondPlayer',
        "startedAt" timestamptz,
        "finishedAt" timestamptz
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "pair_game_players" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "createdAt" timestamptz NOT NULL DEFAULT now(),
        "updatedAt" timestamptz DEFAULT now(),
        "deletedAt" timestamptz,
        "version" integer NOT NULL DEFAULT 1,
        "gameId" uuid NOT NULL REFERENCES "pair_games"("id") ON DELETE RESTRICT,
        "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE RESTRICT,
        "position" integer NOT NULL CHECK ("position" IN (1, 2)),
        "isGameFinished" boolean NOT NULL DEFAULT false,
        UNIQUE ("gameId", "position"),
        UNIQUE ("gameId", "userId")
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "pair_game_questions" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "createdAt" timestamptz NOT NULL DEFAULT now(),
        "updatedAt" timestamptz DEFAULT now(),
        "deletedAt" timestamptz,
        "version" integer NOT NULL DEFAULT 1,
        "gameId" uuid NOT NULL REFERENCES "pair_games"("id") ON DELETE RESTRICT,
        "questionId" uuid NOT NULL REFERENCES "quiz_questions"("id") ON DELETE RESTRICT,
        "position" integer NOT NULL CHECK ("position" BETWEEN 1 AND 5),
        UNIQUE ("gameId", "position"),
        UNIQUE ("gameId", "questionId")
      )
    `);
  }

  async down(queryRunner) {
    await queryRunner.query('DROP TABLE "pair_game_questions"');
    await queryRunner.query('DROP TABLE "pair_game_players"');
    await queryRunner.query('DROP TABLE "pair_games"');
  }
}

module.exports = { CreatePairGames1796600000001 };
