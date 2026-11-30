import { z } from 'zod';
import { EnvVariableName, NodeEnv } from './env-variables.enum';

export type JwtTtl = `${number}${'ms' | 's' | 'm' | 'h' | 'd' | 'w' | 'y'}`;

const envPort = (name: EnvVariableName, example: number) => {
  const error = `Set Env variable ${name}, example: ${example}`;

  return z.coerce.number({ error }).int({ error }).positive({ error });
};

const jwtTtl = (name: EnvVariableName) =>
  z
    .string()
    .regex(/^[1-9]\d*(ms|s|m|h|d|w|y)$/i, {
      error: `Set Env variable ${name}, example: 15m`,
    })
    .transform((value): JwtTtl => value as JwtTtl);

export const envSchema = z.object({
  NODE_ENV: z.enum(NodeEnv, { error: 'Incorrect NODE_ENV value' }),
  PORT: envPort(EnvVariableName.PORT, 3000),
  INCLUDE_TESTING_MODULE: z
    .enum(['true', 'false', '1', '0', 'enabled', 'disabled'], {
      error:
        'Set Env variable INCLUDE_TESTING_MODULE to enable/disable Dangerous for production TestingModule, example: true, available values: true, false, 0, 1, enabled, disabled',
    })
    .transform((value) => ['true', '1', 'enabled'].includes(value)),
  POSTGRES_DB: z.string().min(1, {
    error: `Set Env variable ${EnvVariableName.POSTGRES_DB}, example: my-postgres-db`,
  }),
  POSTGRES_USER: z.string().min(1, {
    error: `Set Env variable ${EnvVariableName.POSTGRES_USER}, example: my-postgres-user`,
  }),
  POSTGRES_PASSWORD: z.string().min(1, {
    error: `Set Env variable ${EnvVariableName.POSTGRES_PASSWORD}, example: my-postgres-password`,
  }),
  POSTGRES_PORT: envPort(EnvVariableName.POSTGRES_PORT, 5432),
  JWT_ACCESS_TOKEN_SECRET: z.string().min(1, {
    error: `Set Env variable ${EnvVariableName.JWT_ACCESS_TOKEN_SECRET}`,
  }),
  JWT_REFRESH_TOKEN_SECRET: z.string().min(1, {
    error: `Set Env variable ${EnvVariableName.JWT_REFRESH_TOKEN_SECRET}`,
  }),
  JWT_ACCESS_TOKEN_TTL: jwtTtl(EnvVariableName.JWT_ACCESS_TOKEN_TTL),
  JWT_REFRESH_TOKEN_TTL: jwtTtl(EnvVariableName.JWT_REFRESH_TOKEN_TTL),
});

export type EnvConfig = z.infer<typeof envSchema>;
