import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MinLength } from "class-validator";

export class SigninDto {
    @ApiProperty({ example: 'email@gmail.com', description: 'User valid email'})
    @IsEmail({}, {message: 'Please enter valid email'})
    email: string;

    @ApiProperty({ example: 'password', description: 'User valid password'})
    @IsString()
    @MinLength(1, {message: 'Password is required'})
    password: string;
}