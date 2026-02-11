import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../modules/user/user.entity";
import { AtuhService } from "./auth.service";
import { AuthController } from "./auth.controller";

@Module({
    imports: [
        TypeOrmModule.forFeature([User])
    ],
    providers: [AtuhService],
    controllers: [AuthController]
})
export class AuthModule {}