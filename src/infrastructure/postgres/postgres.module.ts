import { DynamicModule, Module } from '@nestjs/common';
import { PoolConfig } from 'pg';
import { PostgresService } from './postgres.service';

@Module({})
export class PostgresModule {
  static forRoot(options: PoolConfig): DynamicModule {
    return {
      module: PostgresModule,
      providers: [
        {
          provide: PostgresService,
          useFactory: () => {
            return new PostgresService(options);
          },
        },
      ],
      exports: [PostgresService],
    };
  }

  static forRootAsync(options: {
    useFactory: (...args: any[]) => PoolConfig | Promise<PoolConfig>;
    inject?: any[];
    imports?: any[];
  }): DynamicModule {
    return {
      module: PostgresModule,
      imports: options.imports || [],
      providers: [
        {
          provide: PostgresService,
          inject: options.inject || [],
          useFactory: async (...args) => {
            const config = await options.useFactory(...args);
            return new PostgresService(config);
          },
        },
      ],
      exports: [PostgresService],
    };
  }
}
