import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentsController } from './students/students.controller';
import { FacultiesController } from './faculties/faculties.controller';
import { MobileModule } from './mobile/mobile.module';

@Module({
  imports: [MobileModule],
  controllers: [AppController, StudentsController, FacultiesController],
  providers: [AppService],
})
export class AppModule {}
