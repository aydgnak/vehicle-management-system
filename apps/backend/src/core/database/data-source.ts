import { env } from 'node:process'
import { DataSource } from 'typeorm'
import { dataSourceOptions } from './data-source.options.js'

export default new DataSource({
  ...dataSourceOptions,
  url: env.DATABASE_URL!,
})
