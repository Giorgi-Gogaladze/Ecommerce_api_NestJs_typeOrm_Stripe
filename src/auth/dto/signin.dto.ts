import { IsEmail, IsString, MinLength } from "class-validator";

export class SigninDto {
    @IsEmail({}, {message: 'Please enter valid email'})
    email: string;

    @IsString()
    @MinLength(1, {message: 'Password is required'})
    password: string;
}