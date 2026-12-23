import type { ConfigO } from '@app/core/config'
import type { NestNodeApplication } from '@nestjs/platform-node'
import { Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { NodeAdapter } from '@nestjs/platform-node'
import { AppModule } from './app.module.js'

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter({
      trustProxy: 'loopback',
    }),
  )

  const configService = app.get(ConfigService<ConfigO, true>)

  const port = configService.get('PORT', { infer: true })

  app.enableShutdownHooks()

  await app.listen(port)

  Logger.log(`Application is running on port ${port}`, 'Bootstrap')
}

// eslint-disable-next-line antfu/no-top-level-await
await bootstrap()
