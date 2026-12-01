import { Controller, Get,Query, Param, Post, Body} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto.js';

@Controller('profiles') //decorator- takes the function and do some extra behavior
export class ProfilesController {
    //GET /profiles
    @Get()
    findAll(@Query('age') age:number){
        return [{age}];
    }

    //GET /profiles/:id
    @Get(':id')
    findOne(@Param('id') id: string){
        return {id};
    }

    //Post /profiles
    @Post()
    create(@Body() createProfileDto: CreateProfileDto){
        return{
            name: createProfileDto.name,
            description: createProfileDto.description
        };
    }

    

}
