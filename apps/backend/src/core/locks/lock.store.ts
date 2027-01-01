import type { LockAcquireResult, LockStore } from '@nestjs/locks'
import { Injectable } from '@nestjs/common'
import { LocksStorage } from '@nestjs/locks'
import { EntityManager } from 'typeorm'
import { Lock } from './lock.entity.js'

@Injectable()
export class TypeOrmLockStore implements LockStore {
  constructor(
    storage: LocksStorage,
    private readonly em: EntityManager,
  ) {
    storage.registerSource(this)
  }

  async acquire(key: string, owner: string, ttl: number): Promise<LockAcquireResult> {
    const rows: { fencingToken: string }[] = await this.em.query(
      `
        INSERT INTO "lock" ("key", "owner", "fencingToken", "expiresAt")
        VALUES (
          $1,
          $2,
          nextval('lock_fencing_token_seq'),
          clock_timestamp() + $3::bigint * interval '1 millisecond'
        )
        ON CONFLICT ("key") DO UPDATE SET
          "owner" = EXCLUDED."owner",
          "fencingToken" = GREATEST(
            nextval('lock_fencing_token_seq'),
            "lock"."fencingToken" + 1
          ),
          "expiresAt" = clock_timestamp() + $3::bigint * interval '1 millisecond'
        WHERE
          "lock"."owner" IS NULL
          OR "lock"."expiresAt" <= clock_timestamp()
        RETURNING "fencingToken"
      `,
      [key, owner, ttl],
    )

    const row = rows.at(0)

    if (row === undefined) {
      return { acquired: false }
    }

    const fencingToken = Number(row.fencingToken)

    if (!Number.isSafeInteger(fencingToken) || fencingToken <= 0) {
      throw new RangeError('Invalid fencing token')
    }

    return {
      acquired: true,
      fencingToken,
    }
  }

  async renew(key: string, owner: string, ttl: number): Promise<boolean> {
    const { affected } = await this.em
      .createQueryBuilder()
      .update(Lock)
      .set({
        expiresAt: () => 'clock_timestamp() + CAST(:ttl AS bigint) * interval \'1 millisecond\'',
      })
      .where('"key" = :key', { key })
      .andWhere('"owner" = :owner', { owner })
      .andWhere('"expiresAt" > clock_timestamp()')
      .setParameter('ttl', ttl)
      .execute()

    return affected === 1
  }

  async release(key: string, owner: string): Promise<boolean> {
    const { affected } = await this.em
      .createQueryBuilder()
      .update(Lock)
      .set({
        owner: null,
      })
      .where('"key" = :key', { key })
      .andWhere('"owner" = :owner', { owner })
      .andWhere('"expiresAt" > clock_timestamp()')
      .execute()

    return affected === 1
  }
}
