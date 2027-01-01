import type { LoginO, RegisterO } from '@vms/schemas'
import { Public } from '@nestjs/authentication'
import { Body, Controller, HttpCode, HttpStatus, Post, SerializeOptions } from '@nestjs/common'
import { loginSchema, registerResponseSchema, registerSchema } from '@vms/schemas'
import { AuthService } from './auth.service.js'

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  @Post('register')
  @SerializeOptions({ schema: registerResponseSchema })
  async register(
    @Body({ schema: registerSchema }) data: RegisterO,
  ) {
    return this.authService.register(data)
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body({ schema: loginSchema }) data: LoginO,
  ) {
    return this.authService.login(data)
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Body('refreshToken') refreshToken: string,
  ) {
    return this.authService.refresh(refreshToken)
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  async logout(
    @Body('refreshToken') refreshToken: string,
  ) {
    return this.authService.logout(refreshToken)
  }
}
