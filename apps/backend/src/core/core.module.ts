import { RedisModule, RedisService } from '@app/shared/redis'
import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_GUARD } from '@nestjs/core'
import { minutes, ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler'
import { loads, validate } from './config/index.js'
import { createThrottlerStorage } from './throttling/index.js'

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      validate,
      load: loads,
    }),
    ThrottlerModule.forRootAsync({
      imports: [RedisModule],
      inject: [RedisService],
      useFactory: (redis: RedisService) => ({
        storage: createThrottlerStorage(redis),
        throttlers: [
          {
            ttl: minutes(1),
            limit: 100,
          },
        ],
      }),
    }),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class CoreModule {}
