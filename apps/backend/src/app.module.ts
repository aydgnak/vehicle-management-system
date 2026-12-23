import { CoreModule } from '@app/core'
import { SharedModule } from '@app/shared'
import { Module } from '@nestjs/common'

@Module({
  imports: [
    CoreModule,
    SharedModule,
  ],
})
export class AppModule {}
