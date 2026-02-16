import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Order } from "./order.entity";
import { OrderItem } from "./order_item.entity";
import { OrderController } from "./order.controller";
import { OrderService } from "./order.service";
import { Cart } from "../cart/cart.entity";
import { CartItem } from "../cart/cart_item.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([Order, OrderItem, Cart, CartItem])
    ],
    controllers: [OrderController],
    providers: [OrderService],
})
export class OrderModule {}