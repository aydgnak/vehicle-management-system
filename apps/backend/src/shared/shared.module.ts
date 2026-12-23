import { Module } from '@nestjs/common'
import { PrismaModule } from './prisma/index.js'
import { RedisModule } from './redis/index.js'

@Module({
  imports: [
    PrismaModule,
    RedisModule,
  ],
})
export class SharedModule {}
