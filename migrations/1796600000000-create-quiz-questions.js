class CreateQuizQuestions1796600000000 {
  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TABLE "quiz_questions" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "createdAt" timestamptz NOT NULL DEFAULT now(),
        "updatedAt" timestamptz NOT NULL DEFAULT now(),
        "deletedAt" timestamptz,
        "version" integer NOT NULL DEFAULT 1,
        "body" varchar(500) NOT NULL,
        "correctAnswers" jsonb NOT NULL,
        "published" boolean NOT NULL DEFAULT false,
        CONSTRAINT "PK_quiz_questions" PRIMARY KEY ("id")
      )
    `);
  }

  async down(queryRunner) {
    await queryRunner.query('DROP TABLE "quiz_questions"');
  }
}

module.exports = { CreateQuizQuestions1796600000000 };
