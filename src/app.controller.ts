import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello() {
    return {
      hostname: process.env.HOSTNAME,
      taskName: process.env.TASK_NAME,
    };
  }
}
