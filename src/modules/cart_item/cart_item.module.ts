import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CartItem } from "./cart_item.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([CartItem])
    ]
})
export class CartItemModule {}