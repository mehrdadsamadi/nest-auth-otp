import { registerAs } from '@nestjs/config';

export enum ConfigKeys {
  App = 'App',
  Db = 'Db',
  Jwt = 'Jwt',
}

const AppConfig = registerAs(ConfigKeys.App, () => ({
  port: 3000,
}));

const JwtConfig = registerAs(ConfigKeys.Jwt, () => ({
  accessTokenSecret: '1379',
  refreshTokenSecret: '1379',
}));

const DbConfig = registerAs(ConfigKeys.Db, () => ({
  port: 5432,
  host: 'localhost',
  username: 'postgres',
  password: '1379',
  database: 'nest-auth-otp',
}));

export const configurations = [AppConfig, DbConfig, JwtConfig];
