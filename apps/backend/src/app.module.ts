import { AuthModule } from '@app/auth'
import { CoreModule } from '@app/core'
import { SharedModule } from '@app/shared'
import { UserModule } from '@app/user'
import { Module } from '@nestjs/common'

@Module({
  imports: [
    CoreModule,
    SharedModule,
    UserModule,
    AuthModule,
  ],
})
export class AppModule {}
