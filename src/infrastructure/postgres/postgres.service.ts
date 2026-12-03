import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool, type PoolConfig } from 'pg';

@Injectable()
export class PostgresService extends Pool implements OnModuleDestroy {
  constructor(config: PoolConfig) {
    super(config);
  }
  async onModuleDestroy() {
    await this.end();
  }
}
