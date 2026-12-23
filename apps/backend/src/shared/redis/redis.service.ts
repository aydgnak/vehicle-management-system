import type { OnModuleDestroy, OnModuleInit } from '@nestjs/common'
import type { ConfigO } from '../../core/config/index.js'
import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { Redis } from 'ioredis'

@Injectable()
export class RedisService extends Redis implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name)
  private unavailable = false

  constructor(
    configService: ConfigService<ConfigO, true>,
  ) {
    super(configService.get('REDIS_URL', { infer: true }), {
      lazyConnect: true,
      connectTimeout: 5000,
      maxRetriesPerRequest: 1,
    })

    this.on('error', (error: Error) => {
      if (this.unavailable) {
        return
      }

      this.unavailable = true
      this.logger.error(`Redis connection failed: ${error.message}`)
    })

    this.on('ready', () => {
      if (this.unavailable) {
        this.logger.log('Redis connection restored')
      }

      this.unavailable = false
    })
  }

  async onModuleInit() {
    try {
      await this.connect()
    }
    catch (error) {
      this.disconnect()
      throw error
    }
  }

  async onModuleDestroy() {
    if (this.status !== 'ready') {
      this.disconnect()
      return
    }

    try {
      await this.quit()
    }
    catch (error) {
      this.disconnect()
      this.logger.warn('Redis connection could not be closed gracefully', error)
    }
  }
}
