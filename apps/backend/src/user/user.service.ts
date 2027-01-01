import { Injectable } from '@nestjs/common'
import { EntityManager } from 'typeorm'
import { User } from './user.entity.js'

@Injectable()
export class UserService {
  constructor(
    private readonly em: EntityManager,
  ) {}

  async findByEmail(email: string) {
    return this.em.findOneBy(User, {
      email,
    })
  }

  async findByUUID(uuid: string) {
    return this.em.findOneBy(User, {
      uuid,
    })
  }

  async create(email: string, password?: string) {
    const user = this.em.create(User, {
      email,
      password,
    })

    return this.em.save(user)
  }
}
