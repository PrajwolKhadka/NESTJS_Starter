import { Controller, Get,Query, Param, Post, Body, Put, Delete, HttpCode, HttpStatus} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { ProfilesService } from './profiles.service.js';

@Controller('profiles') //decorator- takes the function and do some extra behavior
export class ProfilesController {

    constructor(private profilesService: ProfilesService){}

    //GET /profiles
    @Get()
    findAll(){
        return this.profilesService.findAll();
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

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() updateProfileDto: UpdateProfileDto
    ){
        return {
            id,
            ...updateProfileDto
        }
    }
    
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove (@Param('id') id: string){}

}
