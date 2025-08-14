import { Injectable } from '@nestjs/common';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { ConfigKeys } from './config';

@Injectable()
export class TypeOrmDbConfig implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService) {}
  createTypeOrmOptions(
    connectionName?: string,
  ): Promise<TypeOrmModuleOptions> | TypeOrmModuleOptions {
    return {
      type: 'postgres',
      port: this.configService.get<number>(`${ConfigKeys.Db}.port`),
      host: this.configService.get<string>(`${ConfigKeys.Db}.host`),
      username: this.configService.get<string>(`${ConfigKeys.Db}.username`),
      password: this.configService.get<string>(`${ConfigKeys.Db}.password`),
      synchronize: true,
    };
  }
}
