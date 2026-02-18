import { Injectable } from "@nestjs/common";
import Stripe from "stripe";

@Injectable()
export class StripeService{
    private stripe: Stripe;

    constructor(){
        this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
            apiVersion: "2026-01-28.clover"
        })
    }

    async createPaymentIntent(amount: number, orderId:string){
        return await this.stripe.paymentIntents.create({
            amount: Math.round(amount * 100),
            currency: process.env.STRIPE_CURRENCY!,
            metadata: { orderId }
        })
    }

    constructEvent(sig: string, payload: Buffer){
        return this.stripe.webhooks.constructEvent(
            payload,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET!
        )
    }
}