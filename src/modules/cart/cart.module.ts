import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Cart } from "./cart.entity";
import { Cartcontroller } from "./cart.controller";
import { CartService } from "./cart.service";

@Module({
    imports: [
        TypeOrmModule.forFeature([Cart]),
    ],
    controllers: [Cartcontroller],
    providers: [CartService],
    exports: [TypeOrmModule]
})
export class CartModule {}