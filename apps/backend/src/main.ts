import { env } from 'node:process'
import { NestFactory } from '@nestjs/core'
import { NodeAdapter } from '@nestjs/platform-node'
import { AppModule } from './app.module.js'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new NodeAdapter())

  await app.listen(env.PORT ?? 3000)
}

// eslint-disable-next-line antfu/no-top-level-await
await bootstrap()
