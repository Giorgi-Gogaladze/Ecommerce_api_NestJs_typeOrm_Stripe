import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../modules/user/user.entity";
import { AtuhService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { JwtStrategy } from "./jwt.strategy";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";

@Module({
    imports: [
        PassportModule.register({ defaultStrategy: 'jwt'}),
        JwtModule.register({
            secret: 'topSecret5432',
            signOptions: {
                expiresIn: '24h'
            }
        }),
        TypeOrmModule.forFeature([User])
    ],
    providers: [AtuhService, JwtStrategy],
    controllers: [AuthController],
    exports: [AtuhService, JwtStrategy, PassportModule]
})
export class AuthModule {}