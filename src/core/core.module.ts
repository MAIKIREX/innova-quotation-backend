import { Module } from '@nestjs/common';
import { CoreConfigModule } from './config/config.module';
import { DataBaseModule } from './config/database/database.module';
@Module({
  imports: [
    CoreConfigModule, // Config global + validación
    DataBaseModule,   // Conexión TypeORM
  ]
})
export class CoreModule {}
