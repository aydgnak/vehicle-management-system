import type { DataSourceOptions } from 'typeorm'
import { join } from 'node:path'

export const dataSourceOptions = {
  type: 'postgres',
  entities: [
    join(import.meta.dirname, '../../**/*.entity.{ts,js}'),
  ],
  migrations: [
    join(import.meta.dirname, 'migrations/*.{ts,js}'),
  ],
  synchronize: false,
} satisfies DataSourceOptions
