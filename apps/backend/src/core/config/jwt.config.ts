import { env } from 'node:process'
import { registerAs } from '@nestjs/config'
import { object, parse, string } from 'valibot'

export const jwtSchema = object({
  JWT_ACCESS_TOKEN_KEY: string(),
  JWT_ACCESS_TOKEN_TTL: string(),
  JWT_REFRESH_TOKEN_TTL: string(),
  JWT_REFRESH_TOKEN_ABSOLUTE_TTL: string(),
})

export const jwtConfig = registerAs('jwt', () => parse(jwtSchema, {
  JWT_ACCESS_TOKEN_KEY: env.JWT_ACCESS_TOKEN_KEY,
  JWT_ACCESS_TOKEN_TTL: env.JWT_ACCESS_TOKEN_TTL,
  JWT_REFRESH_TOKEN_TTL: env.JWT_REFRESH_TOKEN_TTL,
  JWT_REFRESH_TOKEN_ABSOLUTE_TTL: env.JWT_REFRESH_TOKEN_ABSOLUTE_TTL,
}))
