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
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";

@Controller('order')
@ApiBearerAuth('token')
export class OrderController {
    constructor(private readonly orderService: OrderService){}

    @Post()
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({ summary: 'Create a new order from the current cart' })
    @ApiResponse({ status: 201, description: 'Order successfully created.' })
    async createOrder(
        @GetUser() user: User,
        @Body() createOrderDto: CreateOrderDto
    ): Promise<Order>{return await this.orderService.createOrder(user, createOrderDto)}


    @Get('/my_order')
    @ApiOperation({ summary: 'Get all orders for the logged-in user' })
    @UseGuards(AuthGuard('jwt'))
    async getMyOrder(
        @GetUser() user: User
    ): Promise<Order[]>{
        return await this.orderService.getMyOrder(user);
    }


    @Get('active_orders')
    @UseGuards(AuthGuard('jwt'))
    @Roles(UserRole.ADMIN)
    @ApiOperation({ summary: 'ADMIN ONLY: Get all active orders in the system' })
    @ApiResponse({ status: 403, description: 'Forbidden: Requires Admin role.' })
    async getAllOrders(): Promise<Order[]>
    {
        return await this.orderService.getActiveOrders()
    }


    @Get('canceled_orders')
    @UseGuards(AuthGuard('jwt'))
    @Roles(UserRole.ADMIN)
    @ApiOperation({ summary: 'ADMIN ONLY: Get all canceled orders' })
    @ApiResponse({ status: 403, description: 'Forbidden: Requires Admin role.' })
    async getCanceledOrders(): Promise<Order[]>
    {
        return await this.orderService.getCanceledOrders()
    }

    
    @Patch('/:id/status')
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @ApiOperation({ summary: 'ADMIN ONLY: Update order status (Shipped, Delivered, etc.)' })
    @ApiParam({ name: 'id', description: 'The Order ID' })
    @ApiBody({ enum: OrderStatus, description: 'The new status of the order' })
    async updateStatus(
        @Param('id') id: string,
        @Body('status') status: OrderStatus
    ){
        return await this.orderService.updateStatus(id, status)
    }

    
    @UseGuards(AuthGuard('jwt'))
    @Patch('/:id/cancel')
    @ApiOperation({ summary: 'Cancel an existing order' })
    async cancelOrder(
        @Param('id') id: string,
        @GetUser() user: User
    ){
        return await this.orderService.cancelOrder(id, user)
    }
    
    @UseGuards(AuthGuard('jwt'))
    @Get('/:id')
    @ApiOperation({ summary: 'Get details of a specific order' })
    async getOrderById(
        @Param('id') id: string,
        @GetUser() user: User
    ): Promise<Order>{
        return await this.orderService.getOrderById(id, user)
    }

}