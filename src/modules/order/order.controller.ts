import { Body, Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { OrderService } from "./order.service";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../../auth/custom_decorators/get-user.decorator";
import { User } from "../user/user.entity";
import { CreateOrderDto } from "./dtos/createOrder.dto";
import { Order } from "./order.entity";

@Controller('order')
@UseGuards(AuthGuard('jwt'))
export class OrderController {
    constructor(private readonly orderService: OrderService){}

    @Post()
    async createOrder(
        @GetUser() user: User,
        @Body() createOrderDto: CreateOrderDto
    ): Promise<Order>{return await this.orderService.createorder(user, createOrderDto)}

    @Get('/my_order')
    async getMyOrder(
        @GetUser() user: User
    ): Promise<Order[]>{
        return await this.orderService.getMyOrder(user);
    }

    @Get('/:id')
    async getOrderById(
        @Param('id') id: string,
        @GetUser() user: User
    ): Promise<Order>{
        return await this.orderService.getOrderById(id, user)
    }

}