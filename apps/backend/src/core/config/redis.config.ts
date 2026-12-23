import { env } from 'node:process'
import { registerAs } from '@nestjs/config'
import { object, parse } from 'valibot'
import { envUrlPipe } from './pipes/env-url.pipe.js'

export const redisSchema = object({
  REDIS_URL: envUrlPipe(['redis:', 'rediss:']),
})

export const redisConfig = registerAs('redis', () => parse(redisSchema, {
  REDIS_URL: env.REDIS_URL,
}))
