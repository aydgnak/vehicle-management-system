import type { RedisService } from '@app/shared/redis'
import type { OnApplicationShutdown } from '@nestjs/common'
import type { ThrottlerStorage } from '@nestjs/throttler'
import { ThrottlerStorageRedisService } from '@nest-lab/throttler-storage-redis'
import { ThrottlerStorageService } from '@nestjs/throttler'

export function createThrottlerStorage(redis: RedisService): ThrottlerStorage & OnApplicationShutdown {
  const redisStorage = new ThrottlerStorageRedisService(redis)
  const memoryStorage = new ThrottlerStorageService()

  return {
    async increment(...args) {
      if (redis.status === 'ready') {
        try {
          return await redisStorage.increment(...args)
        }
        catch {}
      }

      return memoryStorage.increment(...args)
    },

    onApplicationShutdown() {
      memoryStorage.onApplicationShutdown()
    },
  }
}
