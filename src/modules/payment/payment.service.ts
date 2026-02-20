import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Payment } from "./payment.entity";
import { Repository } from "typeorm";
import { Order } from "../order/order.entity";
import { StripeService } from "./stripe.service";
import { OrderStatus, PaymentStatus } from "../../enums/enums";

@Injectable()
export class PaymentService{
    constructor(
        @InjectRepository(Payment)
        private readonly PaymentRepository: Repository<Payment>,

        @InjectRepository(Order)
        private readonly OrderRepository: Repository<Order>,
        private stripeService: StripeService,
    ){}

    async createCheckout(orderId: string){
        const order = await this.OrderRepository.findOne({where: {id: orderId}});
        if(!order) throw new NotFoundException('Order not found!');

        const intent = await this.stripeService.createPaymentIntent(order.totalAmount, orderId);

        const payment = this.PaymentRepository.create({
            amount: order.totalAmount,
            currency: 'USD',
            status: PaymentStatus.PENDING,
            paymentMethod: 'card',
            transId: intent.id,
            order: order,
        });
        await this.PaymentRepository.save(payment);
        return{ clientSecret:  intent.client_secret};
    }

    async handleSuccessfullPayment(paymentIntentId: string){
        const payment = await this.PaymentRepository.findOne({
            where: {transId: paymentIntentId},
            relations: ['order']
        });

        if(payment){
           payment.status =  PaymentStatus.COMPLETED;
           await this.PaymentRepository.save(payment);

           payment.order.orderStatus = OrderStatus.PAID;
           await this.OrderRepository.save(payment.order)
        }
    }

    async handleFailedPayment(paymentIntentId: string){
        const payment = await this.PaymentRepository.findOne({
        where: { transId: paymentIntentId },
        relations: ['order']
    });
    if(payment){
        payment.status = PaymentStatus.FAILED;
        await this.PaymentRepository.save(payment);

        payment.order.orderStatus = OrderStatus.FAILED;
        await this.OrderRepository.save(payment.order)
    }

    }
}