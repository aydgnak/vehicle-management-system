import { existsSync } from 'node:fs'
import { env, loadEnvFile } from 'node:process'
import { DataSource } from 'typeorm'
import { dataSourceOptions } from './data-source.options.js'

if (existsSync('.env')) {
  loadEnvFile()
}

if (env.DATABASE_URL === undefined) {
  throw new Error('DATABASE_URL is not defined')
}

export default new DataSource({
  ...dataSourceOptions,
  url: env.DATABASE_URL,
})
