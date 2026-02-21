import { Body, Controller, Get, Patch, Post, UseGuards } from "@nestjs/common";
import { AtuhService } from "./auth.service";
import { SignupDto } from "./dto/signup.dto";
import { SigninDto } from "./dto/signin.dto";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "./custom_decorators/get-user.decorator";
import { User } from "../modules/user/user.entity";
import { UpdateUserDto } from "./dto/update-user.dto";
import { ApiBearerAuth, ApiOperation } from "@nestjs/swagger";

@Controller('auth')
export class AuthController{
    constructor(private authService: AtuhService){}

    @ApiOperation({ summary: 'Register a new user' })
    @Post('/signup')
    async signup(@Body() signupDto: SignupDto): Promise<void>{
        return this.authService.signUp(signupDto)
    }

    @ApiOperation({ summary: 'Log in to receive a JWT access token' })
    @Post('/signin')
    async signin(@Body() signinDto: SigninDto): Promise<{accessToken: string}>{
        return this.authService.signIn(signinDto)
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get current logged-in user profile' })
    @Get('/profile')
    @UseGuards(AuthGuard())
    async getProfile(@GetUser() user: User){
      return user;
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Update user profile details' })
    @Patch('/update-profile')
    @UseGuards(AuthGuard())
    async updateProfile(
        @GetUser() user: User,
        @Body() updateUserDto: UpdateUserDto
    ){
        return this.authService.updateUser(user, updateUserDto)
    }
}