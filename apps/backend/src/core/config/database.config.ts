import { env } from 'node:process'
import { registerAs } from '@nestjs/config'
import { object, parse } from 'valibot'
import { envUrlPipe } from './pipes/env-url.pipe.js'

export const databaseSchema = object({
  DATABASE_URL: envUrlPipe(['postgres:', 'postgresql:']),
})

export const databaseConfig = registerAs('database', () => parse(databaseSchema, {
  DATABASE_URL: env.DATABASE_URL,
}))
