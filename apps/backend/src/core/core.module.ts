import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { loads, validate } from './config/index.js'

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      validate,
      load: loads,
    }),
  ],
})
export class CoreModule {}
