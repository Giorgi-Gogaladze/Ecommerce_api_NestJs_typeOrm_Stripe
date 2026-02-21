import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class UpdateUserDto {
    @ApiProperty({ example: 'newemail@gmail.com', description: 'Users new email'})
    @IsOptional()
    @IsEmail({}, {message: 'Please provide a valid email'})
    email?: string;

    @ApiProperty({ example: 'newpassword', description: 'Users new password'})
    @IsOptional()
    @IsString()
    @MinLength(8)
    @MaxLength(20)
    password?: string;

    @ApiProperty({ example: 'password', description: 'Users old password'})
    @IsOptional()
    @IsString()
    oldPassword?: string;

    @ApiProperty({ example: 'John', description: 'Users new firstname'})
    @IsOptional()
    @IsString()
    @MinLength(1)
    firstName?: string;

    @ApiProperty({ example: 'Wood', description: 'Users new lastname'})
    @IsOptional()
    @IsString()
    @MinLength(1)
    lastName?: string;

}