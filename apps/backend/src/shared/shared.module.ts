import { Module } from '@nestjs/common'
import { RedisModule } from './redis/index.js'

@Module({
  imports: [
    RedisModule,
  ],
})
export class SharedModule {}
