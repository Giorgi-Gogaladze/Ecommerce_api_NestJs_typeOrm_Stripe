import { ConflictException, Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../modules/user/user.entity";
import { Repository } from 'typeorm'
import { SignupDto } from "./dto/signup.dto";
import * as bcrypt from 'bcrypt'
import { JwtService } from "@nestjs/jwt";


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
}