import { BadRequestException, Body, Controller, Head, Headers, Post, Req, UseGuards } from "@nestjs/common";
import { PaymentService } from "./payment.service";
import { StripeService } from "./stripe.service";
import { AuthGuard } from "@nestjs/passport";
import { ApiBearerAuth, ApiBody, ApiHeader, ApiOperation, ApiResponse } from "@nestjs/swagger";

@UseGuards(AuthGuard('jwt'))
@Controller('payments')
export class PaymentController{
    constructor(
        private readonly paymentService: PaymentService,
        private readonly stripeService: StripeService
    ){}

    @ApiBearerAuth('token')
    @ApiOperation({ summary: 'Create a Stripe Checkout session for an order' })
    @ApiBody({ schema: { properties: { orderId: { type: 'string', example: 'uuid-123' } } } })
    @Post('checkout')
    async checkout( @Body('orderId') orderId: string ){
        return await this.paymentService.createCheckout(orderId)
    }

    @Post('webhook')
    @ApiOperation({ 
        summary: 'Stripe Webhook endpoint', 
        description: 'Handles events sent by Stripe (Payment Success/Failure). Do not call this manually.' 
    })
    @ApiHeader({
        name: 'stripe-signature',
        description: 'Header used to verify that the request came from Stripe',
        required: true,
    })
    @ApiResponse({ status: 200, description: 'Webhook received' })
    @ApiResponse({ status: 400, description: 'Invalid signature or payload' })
    async handleWebhook(
        @Req() req: any,
        @Headers('stripe-signature') sig: string
    ){
        if (!sig) throw new BadRequestException('No signature');

        let event: any;

        const paymentIntent = event.data.object;

        try {
            event = this.stripeService.constructEvent(sig, req.rawBody);
        } catch (err: any) {
            throw new BadRequestException(`Webhook Error: ${err.message}`);
        }

        switch(event.type){
            case 'payment_intent.succeeded':
                await this.paymentService.handleSuccessfullPayment(paymentIntent.id)
                break;

            case 'payment_intent.payment_failed': 
                await this.paymentService.handleFailedPayment(paymentIntent.id)
                break;
        }

        return {recieved: true}
    }
}