import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';

export const typeOrmConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  url: configService.get<string>('database.url', { infer: true }),
  synchronize: true,
  autoLoadEntities: true,
  logging: true,
  ...(configService.get<string>('env', { infer: true }) === 'local'
    ? {
        ssl: false,
      }
    : {
        ssl: true,
        extra: {
          ssl: {
            require: true,
            rejectUnauthorized: false,
          },
        },
      }),
  migrationsRun: true,
  entities: [join(__dirname, '@/../', 'database/entities/**/*{.ts,.js}')],
  migrations: [join(__dirname, '@/../', 'database/migrations/**/*{.ts,.js}')],
});
