import type { Relation } from 'typeorm'
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm'
import { User } from '../../user/user.entity.js'

@Entity('refresh-token')
@Index('refresh_token_family_id_idx', ['familyId'])
@Index('refresh_token_user_id_idx', ['userId'])
@Index('refresh_token_family_expires_at_idx', ['familyExpiresAt'])
export class RefreshToken {
  @PrimaryColumn({ type: 'text' })
  id: string

  @Column({ type: 'text' })
  familyId: string

  @Column({ type: 'uuid' })
  userId: string

  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId', referencedColumnName: 'uuid' })
  user: Relation<User>

  @Column({ type: 'timestamptz' })
  createdAt: Date

  @Column({ type: 'timestamptz' })
  expiresAt: Date

  @Column({ type: 'timestamptz' })
  familyExpiresAt: Date

  @Column({ type: 'timestamptz', nullable: true })
  usedAt: Date | null

  @Column({ default: false })
  revoked: boolean

  @Column({ type: 'jsonb', nullable: true })
  claims: Record<string, unknown> | null
}
