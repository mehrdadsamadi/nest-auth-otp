import { Module } from '@nestjs/common';
import { ConfigsModule } from './modules/config/configs.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmDbConfig } from './config/typeorm.config';

@Module({
  imports: [
    ConfigsModule,
    TypeOrmModule.forRootAsync({
      useClass: TypeOrmDbConfig,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
