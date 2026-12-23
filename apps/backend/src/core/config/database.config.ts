import { env } from 'node:process'
import { registerAs } from '@nestjs/config'
import { object, parse, pipe, regex, string } from 'valibot'

export const databaseSchema = object({
  DATABASE_URL: pipe(
    string(),
    regex(/^postgres(?:ql)?:\/\/\S+$/, 'Expected a direct PostgreSQL connection URL'),
  ),
})

export const databaseConfig = registerAs('database', () => parse(databaseSchema, {
  DATABASE_URL: env.DATABASE_URL,
}))
