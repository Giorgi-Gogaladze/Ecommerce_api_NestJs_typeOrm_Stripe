import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OrderItem } from "./order_item.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([OrderItem])
    ]
})
export class OrderItemModule {}