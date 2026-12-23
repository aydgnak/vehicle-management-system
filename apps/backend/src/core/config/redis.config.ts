import { env } from 'node:process'
import { registerAs } from '@nestjs/config'
import { object, parse, pipe, regex, string } from 'valibot'

export const redisSchema = object({
  REDIS_URL: pipe(
    string(),
    regex(/^rediss?:\/\/[^/?#\s]\S*$/, 'Expected a Redis connection URL (redis:// or rediss://)'),
  ),
})

export const redisConfig = registerAs('redis', () => parse(redisSchema, {
  REDIS_URL: env.REDIS_URL,
}))
