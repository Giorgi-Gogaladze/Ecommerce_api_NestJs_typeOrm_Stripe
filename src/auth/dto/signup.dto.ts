import { IsEmail, IsString, Matches, MaxLength, MinLength } from "class-validator";

export class SignupDto {
    @IsEmail()
    email: string;

    @IsString()
    @MaxLength(20, {message: 'Password must not be more than 20 characters'})
    @MinLength(8, {message: 'Password must be at least 8 characters'})
    @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
        message: 'Password is too weak'
    })
    password: string;


    @IsString()
    @MinLength(3)
    @MaxLength(50)
    firstName: string;

    @IsString()
    @MinLength(3)
    @MaxLength(50)
    lastName: string;
}