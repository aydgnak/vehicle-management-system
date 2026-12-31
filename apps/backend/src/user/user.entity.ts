import { Column, Entity } from 'typeorm'
import { BaseEntity } from '../core/database/base.entity.js'

@Entity('user')
export class User extends BaseEntity {
  @Column({ type: 'varchar', unique: true })
  email: string

  @Column({ type: 'varchar', nullable: true })
  password: string | null
}
