import { PassportStrategy } from "@nestjs/passport";
import { InjectRepository } from "@nestjs/typeorm";
import { ExtractJwt, Strategy } from "passport-jwt";
import { User } from "../modules/user/user.entity";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { Repository } from "typeorm";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: 'topSecret5432'
        })
    }

    async validate(paylaod: {email: string}){
        const {email} = paylaod;
        const user = await this.userRepository.findOneBy({email});

        if(!user){
            throw new UnauthorizedException()
        }
        return user;
    }
}