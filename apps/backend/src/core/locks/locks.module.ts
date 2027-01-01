import { Module } from '@nestjs/common'
import { LocksModule as NestLocksModule } from '@nestjs/locks'
import { TypeOrmLockStore } from './lock.store.js'

@Module({
  imports: [
    NestLocksModule.forRoot(),
  ],
  providers: [
    TypeOrmLockStore,
  ],
})
export class LocksModule {}
