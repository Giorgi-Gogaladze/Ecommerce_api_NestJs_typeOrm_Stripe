import { MiddlewareConsumer, Module, NestModule, RequestMethod } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Payment } from "./payment.entity";
import { PaymentController } from "./payment.controller";
import { PaymentService } from "./payment.service";
import * as express from 'express';
import { StripeService } from "./stripe.service";
import { OrderModule } from "../order/order.module";

@Module({
    imports: [
        TypeOrmModule.forFeature([Payment]),
        OrderModule
    ],
    controllers: [PaymentController],
    providers: [PaymentService, StripeService]
})
export class PaymentModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
            .apply(
                express.raw({ type: 'application/json'})
            )
        .forRoutes({
            path: 'payments/webhook',
            method: RequestMethod.POST
        })
    }
}