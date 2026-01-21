import { Controller, Get,Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('/about')
  aboutPage(){
    
    return 'this is about page'
  }
  @Post()
  insertStudent(){
    return 'this is method to add student.'
  }
}


