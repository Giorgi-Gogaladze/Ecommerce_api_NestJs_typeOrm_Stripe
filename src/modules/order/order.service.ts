import { BadRequestException, flatten, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Order } from "./order.entity";
import { Repository } from "typeorm";
import { OrderItem } from "./order_item.entity";
import { Cart } from "../cart/cart.entity";
import { CartItem } from "../cart/cart_item.entity";
import { User } from "../user/user.entity";
import { CreateOrderDto } from "./dtos/createOrder.dto";
import { OrderStatus } from "../../enums/enums";

@Injectable()
export class OrderService {
    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,
        @InjectRepository(OrderItem)
        private readonly orderItemRepo: Repository<OrderItem>,
        @InjectRepository(Cart)
        private readonly cartRepository: Repository<Cart>,
        @InjectRepository(CartItem)
        private readonly cartItemRepo: Repository<CartItem>

    ){}

    async createorder(user: User, createOrderDto: CreateOrderDto): Promise<Order>{
        const {shippingAddress} = createOrderDto

        const cart = await this.cartRepository.findOne({
            where: { user: {id: user.id}, checkedOut: false},
            relations: ['cartItems', 'cartItems.product']
        });

        if(!cart || cart.cartItems.length === 0){
            throw new BadRequestException('Your cart is empry')
        };

        const totalAmount = cart.cartItems.reduce((sum, item) =>  {
            return sum + (Number(item.product.price) * item.quantity)},0);

        const order = this.orderRepository.create({
            user,
            totalAmount,
            shippingAddress, 
            orderStatus: OrderStatus.PENDING,
            orderNumber: `ORD-${Date.now()}`
        });
        const savedOrder = await this.orderRepository.save(order);

        const orderItems = cart.cartItems.map((cartItem) => {
            return this.orderItemRepo.create({
                price: cartItem.product.price,
                quantity: cartItem.quantity,
                product: cartItem.product,
                order: savedOrder
            })
        });
        await this.orderItemRepo.save(orderItems);

        await this.cartItemRepo.delete({cart: {id: cart.id}});

        return savedOrder;
    }


    async getMyOrder(user: User): Promise<Order[]>{
        return await this.orderRepository.find({
            where: {user: {id: user.id}},
            relations: ['orderItems', 'orderItems.product'],
            order: {createdAt: 'DESC'}
        })
    }

    async getOrderById(id: string, user: User): Promise<Order>{
        const order = await this.orderRepository.findOne({
            where: {id, user: {id: user.id}},
            relations: ['orderItems', 'orderItems.product']
        });

        if(!order){
            throw new NotFoundException('Order not found');
        }

        return order
    }
}