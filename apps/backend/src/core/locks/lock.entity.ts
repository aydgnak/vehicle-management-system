import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('lock')
export class Lock {
  @PrimaryColumn({ type: 'text' })
  key: string

  @Column({ type: 'text', nullable: true })
  owner: string | null

  @Column({ type: 'bigint' })
  fencingToken: string

  @Column({ type: 'timestamptz' })
  expiresAt: Date
}
