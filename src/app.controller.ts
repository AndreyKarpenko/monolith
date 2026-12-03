import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Customer } from './interface';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  findAll(): Promise<Customer[]> {
    return this.appService.findAll();
  }
}
