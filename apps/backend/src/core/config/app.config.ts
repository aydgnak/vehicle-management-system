import { env } from 'node:process'
import { registerAs } from '@nestjs/config'
import { object, parse, picklist, pipe, string, toNumber } from 'valibot'
import { envUrlPipe } from './pipes/env-url.pipe.js'

export const appSchema = object({
  PORT: pipe(string(), toNumber()),
  NODE_ENV: picklist(['development', 'production']),
  CLIENT_URL: envUrlPipe(['http:', 'https:']),
})

export const appConfig = registerAs('app', () => parse(appSchema, {
  PORT: env.PORT,
  NODE_ENV: env.NODE_ENV,
  CLIENT_URL: env.CLIENT_URL,
}))
