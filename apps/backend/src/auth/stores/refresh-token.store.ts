import type { RefreshTokenRecord, RefreshTokenStore } from '@nestjs/authentication'
import { AuthenticationStorage } from '@nestjs/authentication'
import { Injectable } from '@nestjs/common'
import { EntityManager, IsNull, LessThanOrEqual, Repository } from 'typeorm'
import { RefreshToken } from '../entities/refresh-token.entity.js'

@Injectable()
export class TypeOrmRefreshTokenStore implements RefreshTokenStore {
  private readonly repository: Repository<RefreshToken>

  constructor(
    storage: AuthenticationStorage,
    em: EntityManager,
  ) {
    this.repository = em.getRepository(RefreshToken)
    storage.registerSource({ refreshTokens: this })
  }

  async getRefreshToken(id: string): Promise<RefreshTokenRecord | undefined> {
    const token = await this.repository.findOneBy({ id })

    if (token === null) {
      return undefined
    }

    const { revoked, user, usedAt, claims, ...record } = token

    return {
      ...record,
      usedAt: usedAt ?? undefined,
      claims: claims ?? undefined,
    }
  }

  async saveRefreshToken(record: RefreshTokenRecord): Promise<void> {
    const token = this.repository.create({
      ...record,
      usedAt: record.usedAt ?? null,
      claims: record.claims ?? null,
      revoked: false,
    })

    await this.repository.save(token)
  }

  async markRefreshTokenUsed(id: string, at: Date): Promise<boolean> {
    const { affected } = await this.repository.update(
      {
        id,
        usedAt: IsNull(),
        revoked: false,
      },
      {
        usedAt: at,
      },
    )

    return affected === 1
  }

  async revokeRefreshTokenFamily(familyId: string): Promise<void> {
    await this.repository.update(
      { familyId },
      { revoked: true },
    )
  }

  async isRefreshTokenFamilyRevoked(familyId: string): Promise<boolean> {
    return this.repository.existsBy({
      familyId,
      revoked: true,
    })
  }

  async revokeUserRefreshTokens(userId: string): Promise<void> {
    await this.repository.update(
      { userId },
      { revoked: true },
    )
  }

  async deleteExpiredRefreshTokens(): Promise<void> {
    await this.repository.delete({
      familyExpiresAt: LessThanOrEqual(new Date()),
    })
  }
}
