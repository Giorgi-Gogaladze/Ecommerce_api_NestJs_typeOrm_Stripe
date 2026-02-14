import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../modules/user/user.entity";
import { Repository } from 'typeorm'
import { SignupDto } from "./dto/signup.dto";
import * as bcrypt from 'bcrypt'
import { JwtService } from "@nestjs/jwt";
import { SigninDto } from "./dto/signin.dto";
import { UpdateUserDto } from "./dto/update-user.dto";


@Injectable()
export class AtuhService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly jwtService: JwtService
    ){}

    async signUp(singupDto: SignupDto): Promise<any>{
        const {email, password, firstName, lastName } = singupDto;
        
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt)

        const user = this.userRepository.create({
            email,
            firstName,
            lastName, 
            password: hashedPassword,
        });
        try {
            await this.userRepository.save(user)

            const payload = {email: user.email, sub: user.id}

            const accessToken = this.jwtService.sign(payload);
            return { accessToken};

        } catch (error: any) {
            if(error.code === '23505'){
                throw new ConflictException('User with that email already exist!')
            } else {
                throw new InternalServerErrorException();
            }
        }
    }



    async signIn(signinDto: SigninDto): Promise<{accessToken: string}>{
        const {email, password} = signinDto;

        const user = await this.userRepository.findOne({
            where: {email},
            select: ['id', 'email', 'firstName', 'password', 'lastName']
        });

        if(user && (await bcrypt.compare(password, user.password))){
            const payload = {email: user.email, sub: user.id}
            const accessToken = this.jwtService.sign(payload)

            return {accessToken}
        }
        throw new UnauthorizedException('Invalid emil or password')
    }


    async updateUser(user: User, updateUserDto: UpdateUserDto){
        const {email, firstName, lastName, password, oldPassword } = updateUserDto;

        if(email && email !== user.email){
            const existing = await this.userRepository.findOneBy({email});
            if(existing) throw new ConflictException('Email is in use!')
            user.email = email;    
        }

        if(password){

            if(!oldPassword){
                throw new BadRequestException('Please provide your current password to set a new one.');
            }
            const isMatch = await bcrypt.compare(oldPassword, user.password);

            if (!isMatch) {
            throw new UnauthorizedException('Current password (oldPassword) is incorrect!');
        }

            const salt = await bcrypt.genSalt();
            user.password = await bcrypt.hash(password, salt);
        }

        if(firstName) user.firstName = firstName;
        if(lastName) user.lastName = lastName;

        return this.userRepository.save(user)
    }
}