import { RedisService } from '@app/shared/redis'
import { UserService } from '@app/user'
import { AuthenticationRegistry, JwtBearerProvider, JwtClaims } from '@nestjs/authentication'
import { Injectable } from '@nestjs/common'
import { parse } from 'valibot'
import { AuthenticatedUser, authenticatedUserSchema } from '../schemas/index.js'

@Injectable()
export class JwtAuthProvider extends JwtBearerProvider<AuthenticatedUser> {
  constructor(
    registry: AuthenticationRegistry,
    private readonly redis: RedisService,
    private readonly userService: UserService,
  ) {
    super()

    registry.registerProvider(this)
  }

  async validate(claims: JwtClaims): Promise<AuthenticatedUser | null> {
    const { sub } = claims

    if (sub === undefined) {
      return null
    }

    const cacheKey = this.getCacheKey(sub)
    let cache: string | null = null

    if (this.redis.status === 'ready') {
      cache = await this.redis.get(cacheKey)

      if (cache !== null) {
        try {
          return parse(authenticatedUserSchema, JSON.parse(cache))
        }
        catch {
          await this.redis.del(cacheKey)
        }
      }
    }

    const user = await this.userService.findByUUID(sub)
    if (user === null) {
      return null
    }

    const data = {
      id: user.id,
      uuid: user.uuid,
      email: user.email,
    } satisfies AuthenticatedUser

    if (this.redis.status === 'ready') {
      await this.redis.set(cacheKey, JSON.stringify(data), 'EX', 600)
    }

    return data
  }

  private getCacheKey(uuid: string) {
    return `vms:user:${uuid}`
  }
}
