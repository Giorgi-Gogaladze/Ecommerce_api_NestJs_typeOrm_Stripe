import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class UpdateUserDto {
    @IsOptional()
    @IsEmail({}, {message: 'Please provide a valid email'})
    email?: string;

    @IsOptional()
    @IsString()
    @MinLength(8)
    @MaxLength(20)
    password?: string;

    @IsOptional()
    @IsString()
    oldPassword?: string;

    @IsOptional()
    @IsString()
    @MinLength(1)
    firstName?: string;

    @IsOptional()
    @IsString()
    @MinLength(1)
    lastName?: string;

}