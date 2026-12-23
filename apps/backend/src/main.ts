import type { ConfigO } from './core/config/index.js'
import { Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { NodeAdapter } from '@nestjs/platform-node'
import { AppModule } from './app.module.js'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new NodeAdapter())

  app.enableShutdownHooks()

  const configService = app.get(ConfigService<ConfigO, true>)

  const port = configService.get('PORT', { infer: true })

  await app.listen(port)

  Logger.log(`Application is running on port ${port}`, 'Bootstrap')
}

// eslint-disable-next-line antfu/no-top-level-await
await bootstrap()
