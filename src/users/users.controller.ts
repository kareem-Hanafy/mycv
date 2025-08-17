import { Body, Controller, Get, Post, Put } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { UsersService } from './users.service';


@Controller('auth')
export class UsersController {

    constructor(
        private usersService: UsersService
    ) { }

    @Post('/signup')
    createUser(@Body() body: CreateUserDto) {
        // Logic for creating a user
        return this.usersService.create(body.email, body.password);
    }


    @Get()
    findAll() {
        // return this.usersService.findAll();
    }
}
