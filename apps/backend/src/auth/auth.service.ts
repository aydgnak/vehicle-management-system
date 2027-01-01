import { UserService } from '@app/user'
import { PasswordHasher, TokenService } from '@nestjs/authentication'
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'
import { LoginO, RegisterO } from '@vms/schemas'

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokenService: TokenService,
  ) {}

  async register(data: RegisterO) {
    const { email } = data

    const found = await this.userService.findByEmail(email)
    if (found) {
      throw new ConflictException('User already exists')
    }

    const hashedPassword = await this.passwordHasher.hash(data.password)

    return this.userService.create(email, hashedPassword)
  }

  async login(data: LoginO) {
    const { email, password } = data

    const found = await this.userService.findByEmail(email)
    const valid = await this.passwordHasher.verify(password, found?.password ?? undefined)
    if (found === null || valid === false) {
      throw new UnauthorizedException('Email or password is incorrect')
    }

    return this.tokenService.issue(found.uuid)
  }

  async refresh(refreshToken: string) {
    return this.tokenService.refresh(refreshToken)
  }

  async logout(refreshToken: string) {
    await this.tokenService.revoke(refreshToken)
  }
}
