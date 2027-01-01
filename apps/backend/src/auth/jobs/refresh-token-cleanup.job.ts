import { Injectable } from '@nestjs/common'
import { OnOneInstance } from '@nestjs/locks'
import { Cron, CronExpression } from '@nestjs/schedule'
import { TypeOrmRefreshTokenStore } from '../stores/index.js'

@Injectable()
export class RefreshTokenCleanupJob {
  constructor(
    private readonly refreshTokenStore: TypeOrmRefreshTokenStore,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT, { timeZone: 'UTC' })
  @OnOneInstance({ key: 'auth:refresh-token-cleanup' })
  async cleanup(): Promise<void> {
    await this.refreshTokenStore.deleteExpiredRefreshTokens()
  }
}
