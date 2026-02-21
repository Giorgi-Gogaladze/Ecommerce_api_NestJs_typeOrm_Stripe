import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class SignupDto {
    @ApiProperty({ example: 'email@gmail.com', description: 'User email'})
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'password', description: 'User password'})
    @IsString()
    @MaxLength(20, {message: 'Password must not be more than 20 characters'})
    @MinLength(8, {message: 'Password must be at least 8 characters'})
    password: string;


    @ApiProperty({ example: 'John', description: 'User firstname'})
    @IsString()
    @MinLength(3)
    @MaxLength(50)
    firstName: string;

    @ApiProperty({ example: 'Wood', description: 'User lastname'})
    @IsString()
    @MinLength(3)
    @MaxLength(50)
    lastName: string;
}