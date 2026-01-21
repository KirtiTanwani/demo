import { Controller,Get } from '@nestjs/common';

@Controller('students')
export class StudentsController {
    @Get()
    getAll(){
        return 'this will return every student';
    }
    @Get('\about')
    getAbout(){
        return 'This is about page.'
    }
}


