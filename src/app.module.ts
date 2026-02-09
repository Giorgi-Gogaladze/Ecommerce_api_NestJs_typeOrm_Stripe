import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';
import { configValidtionSchema } from '../config.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidtionSchema,
    }),
    DatabaseModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
