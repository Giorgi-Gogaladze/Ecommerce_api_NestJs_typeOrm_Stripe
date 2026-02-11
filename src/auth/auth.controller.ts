import { Body, Controller, Get, Patch, Post, UseGuards } from "@nestjs/common";
import { AtuhService } from "./auth.service";
import { SignupDto } from "./dto/signup.dto";
import { SigninDto } from "./dto/signin.dto";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "./custom_decorators/get-user.decorator";
import { User } from "../modules/user/user.entity";
import { UpdateUserDto } from "./dto/update-user.dto";

@Controller('auth')
export class AuthController{
    constructor(private authService: AtuhService){}

    @Post('/signup')
    async signup(@Body() signupDto: SignupDto): Promise<void>{
        return this.authService.signUp(signupDto)
    }


    @Post('/signin')
    async signin(@Body() signinDto: SigninDto): Promise<{accessToken: string}>{
        return this.authService.signIn(signinDto)
    }

    @Get('/profile')
    @UseGuards(AuthGuard())
    async getProfile(@GetUser() user: User){
      return user;
    }

    @Patch('/update-profile')
    @UseGuards(AuthGuard())
    async updateProfile(
        @GetUser() user: User,
        @Body() updateUserDto: UpdateUserDto
    ){
        return this.authService.updateUser(user, updateUserDto)
    }
}