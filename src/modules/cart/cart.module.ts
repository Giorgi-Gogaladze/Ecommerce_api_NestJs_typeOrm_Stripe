import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Cart } from "./cart.entity";
import { Cartcontroller } from "./cart.controller";
import { CartService } from "./cart.service";
import { CartItem } from "../cart_item/cart_item.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([Cart, CartItem]),
    ],
    controllers: [Cartcontroller],
    providers: [CartService],
    exports: [TypeOrmModule]
})
export class CartModule {}