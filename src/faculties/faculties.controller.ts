import { Controller, Get, Param } from '@nestjs/common';

@Controller('faculties')
export class FacultiesController {
   
    
    @Get('/:id')
    getById(@Param() params:any){
        return 'this will return faculty by id= '+params.id;
    }
    
    @Get()
    getAllFaculties(){
        const object=[{name:"kirti", age:21},{name:"kirti", age:21},{name:"kirti", age:21}];
        JSON.stringify(object);
        return object;
    }
    // region by without creating params object
    // @Get('/:id')
    // getById(@Param('id') id:string){
    //     return 'this will return faculty by id= '+id;
    // }
    // endregion
}
