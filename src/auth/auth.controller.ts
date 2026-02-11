import { Body, Controller, Post } from "@nestjs/common";
import { AtuhService } from "./auth.service";
import { SignupDto } from "./dto/signup.dto";
import { SigninDto } from "./dto/signin.dto";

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
}