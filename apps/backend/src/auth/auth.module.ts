import { ConfigO } from '@app/core/config'
import { UserModule } from '@app/user'
import { AuthenticationModule } from '@nestjs/authentication'
import { AuthorizationModule } from '@nestjs/authorization'
import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { AuthController } from './auth.controller.js'
import { AuthService } from './auth.service.js'
import { RefreshTokenCleanupJob } from './jobs/index.js'
import { JwtAuthProvider } from './providers/index.js'
import { TypeOrmRefreshTokenStore } from './stores/index.js'

@Module({
  imports: [
    AuthenticationModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService<ConfigO, true>) => ({
        accessToken: {
          key: config.get('JWT_ACCESS_TOKEN_KEY', { infer: true }),
          ttl: config.get('JWT_ACCESS_TOKEN_TTL', { infer: true }),
        },
        refreshToken: {
          ttl: config.get('JWT_REFRESH_TOKEN_TTL', { infer: true }),
          absoluteTtl: config.get('JWT_REFRESH_TOKEN_ABSOLUTE_TTL', { infer: true }),
        },
      }),
    }),
    AuthorizationModule.forRoot(),
    UserModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtAuthProvider,
    TypeOrmRefreshTokenStore,
    RefreshTokenCleanupJob,
  ],
})
export class AuthModule {}
