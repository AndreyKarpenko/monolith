import { Injectable, Inject } from '@nestjs/common';
import { Pool } from 'pg';
import { Customer } from './interface';
import path from 'path';
import * as fs from 'node:fs';
import { PostgresService } from './infrastructure/postgres/postgres.service';

@Injectable()
export class AppService {
  constructor(private readonly db: PostgresService) {}

  getHello(): string {
    return 'Hello World!';
  }

  async findAll(): Promise<Customer[]> {
    const sqlPath = path.join(__dirname, 'sql', 'app.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    const result = await this.db.query<Customer>(sql);
    return result.rows;
  }
}
