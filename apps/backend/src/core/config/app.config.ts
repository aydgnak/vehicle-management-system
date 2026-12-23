import { env } from 'node:process'
import { registerAs } from '@nestjs/config'
import { object, parse, picklist, pipe, string, toNumber } from 'valibot'

export const appSchema = object({
  PORT: pipe(string(), toNumber()),
  NODE_ENV: picklist(['development', 'production']),
})

export const appConfig = registerAs('app', () => parse(appSchema, {
  PORT: env.PORT,
  NODE_ENV: env.NODE_ENV,
}))
