import type { ConfigFactory } from '@nestjs/config'
import type { InferOutput } from 'valibot'
import { getDotPath, object, safeParse } from 'valibot'
import { appConfig, appSchema } from './app.config.js'

// Loads
export const loads: ConfigFactory[] = [
  appConfig,
]

// Schema
const configSchema = object({
  ...appSchema.entries,
})
export type ConfigO = InferOutput<typeof configSchema>

// Validate
export function validate(config: Record<string, unknown>) {
  const parsedConfig = safeParse(configSchema, config)

  if (!parsedConfig.success) {
    const details = parsedConfig.issues
      .map(issue => `${getDotPath(issue)}: ${issue.message}`)
      .join('\n')

    throw new Error(`Invalid configuration:\n${details}`)
  }

  return parsedConfig.output
}
