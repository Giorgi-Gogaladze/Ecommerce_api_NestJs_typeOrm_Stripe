import { Body, Controller, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { OrderService } from "./order.service";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../../auth/custom_decorators/get-user.decorator";
import { User } from "../user/user.entity";
import { CreateOrderDto } from "./dtos/createOrder.dto";
import { Order } from "./order.entity";
import { OrderStatus, UserRole } from "../../enums/enums";
import { RolesGuard } from "../../guards/role.guard";
import { Roles } from "../../auth/custom_decorators/roles.decorator";

@Controller('order')
export class OrderController {
    constructor(private readonly orderService: OrderService){}

    @Post()
    @UseGuards(AuthGuard('jwt'))
    async createOrder(
        @GetUser() user: User,
        @Body() createOrderDto: CreateOrderDto
    ): Promise<Order>{return await this.orderService.createOrder(user, createOrderDto)}


    @Get('/my_order')
    @UseGuards(AuthGuard('jwt'))
    async getMyOrder(
        @GetUser() user: User
    ): Promise<Order[]>{
        return await this.orderService.getMyOrder(user);
    }


    @Get('active_orders')
    @UseGuards(AuthGuard('jwt'))
    @Roles(UserRole.ADMIN)
    async getAllOrders(): Promise<Order[]>
    {
        return await this.orderService.getActiveOrders()
    }


    @Get('canceled_orders')
    @UseGuards(AuthGuard('jwt'))
    @Roles(UserRole.ADMIN)
    async getCanceledOrders(): Promise<Order[]>
    {
        return await this.orderService.getCanceledOrders()
    }

    
    @Patch('/:id/status')
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    async updateStatus(
        @Param('id') id: string,
        @Body('status') status: OrderStatus
    ){
        return await this.orderService.updateStatus(id, status)
    }

    
    @UseGuards(AuthGuard('jwt'))
    @Patch('/:id/cancel')
    async cancelOrder(
        @Param('id') id: string,
        @GetUser() user: User
    ){
        return await this.orderService.cancelOrder(id, user)
    }
    
    @UseGuards(AuthGuard('jwt'))
    @Get('/:id')
    async getOrderById(
        @Param('id') id: string,
        @GetUser() user: User
    ): Promise<Order>{
        return await this.orderService.getOrderById(id, user)
    }

}