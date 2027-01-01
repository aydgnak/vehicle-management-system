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
  @HttpCode(HttpStatus.OK)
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
}
