import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Order } from "./order.entity";
import { Repository } from "typeorm";
import { OrderItem } from "./order_item.entity";
import { Cart } from "../cart/cart.entity";
import { CartItem } from "../cart/cart_item.entity";
import { User } from "../user/user.entity";
import { CreateOrderDto } from "./dtos/createOrder.dto";
import { OrderStatus } from "../../enums/enums";
import { Product } from "../product/product.entity";
import { DataSource } from "typeorm";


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
        private readonly cartItemRepo: Repository<CartItem>,
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
        private readonly dataSource: DataSource
    ){}

    async createOrder(user: User, createOrderDto: CreateOrderDto): Promise<Order>{
        const {shippingAddress} = createOrderDto

        const cart = await this.cartRepository.findOne({
            where: { user: {id: user.id}, checkedOut: false},
            relations: ['cartItems', 'cartItems.product']
        });

        if(!cart || cart.cartItems.length === 0){
            throw new BadRequestException('Your cart is empty')
        };

        return await this.dataSource.transaction(async (manager) => {
            const orderRepository = manager.getRepository(Order);
            const orderItemRepo = manager.getRepository(OrderItem);
            const cartRepository = manager. getRepository(Cart);
            const cartItemRepo = manager.getRepository(CartItem);
            const productRepository = manager.getRepository(Product);


            const totalAmount = cart.cartItems.reduce((sum, item) => {
                return sum + (Number(item.product.price) * item.quantity)
            }, 0)

            const order = orderRepository.create({
                user,
                orderNumber: `ORD-${Date.now()}`,
                orderStatus: OrderStatus.PENDING,
                totalAmount,
                shippingAddress
            });

            const savedOrder = await orderRepository.save(order);


            for(const cartItem of cart.cartItems){
                if(cartItem.product.stock < cartItem.quantity){
                    throw new BadRequestException(`Product: ${cartItem.product.name} is out of stock!`);
                }
                cartItem.product.stock -= cartItem.quantity;
                await productRepository.save(cartItem.product);


                const orderItem = orderItemRepo.create({
                    price: cartItem.product.price,
                    quantity: cartItem.quantity,
                    product: cartItem.product,
                    order: savedOrder
                });
                await orderItemRepo.save(orderItem);

            };
            cart.checkedOut = true;
            await cartRepository.save(cart);
            await cartItemRepo.delete({cart: {id: cart.id}});

            const finalOrder = await this.orderRepository.findOne({
                where: { id: savedOrder.id },
                relations: ['orderItems', 'orderItems.product'] 
            });

            if (!finalOrder) {
                throw new NotFoundException("Order not ofund"); 
            }

            return finalOrder;
        })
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



    async updateStatus(orderId: string, status: OrderStatus): Promise<Order>{
        const order = await this.orderRepository.findOneBy({id: orderId });

        if(!order){
            throw new NotFoundException('Order not found');
        }
        order.orderStatus = status;
        return await this.orderRepository.save(order);
    }



    async cancelOrder(orderId: string, user: User){
        const order = await this.orderRepository.findOne({
            where:{ id: orderId, user: {id: user.id}},
            relations: ['orderItems', 'orderItems.product']
        });
        
        if(!order){
            throw new NotFoundException('Order not found');
        };

        if( order.orderStatus !== OrderStatus.PENDING){
            throw new BadRequestException('Cant cancel the order that is already processed or canceled!');
        }

        const now = new Date();
        const orderTime = order.createdAt;
        const diffInMinutes = (now.getTime() - orderTime.getTime()) / (1000*60);

        if(diffInMinutes > 30){
            throw new BadRequestException('Order cancellation period (30 mins) has expired!')
        }
        
        const productsToUpdate = order.orderItems.map(item => {
            const prod = item.product;
            prod.stock += item.quantity;
            return prod;
        });

        order.orderStatus = OrderStatus.CANCELLED;
        await this.productRepository.save(productsToUpdate);
        return await this.orderRepository.save(order);
    }


    async getActiveOrders(): Promise<Order[]>{
        return await this.orderRepository.find({
            where: {orderStatus: OrderStatus.PENDING},
            relations: ['user', 'orderItems'],
            order: {createdAt: 'ASC'}
        })
    }


    async getCanceledOrders(): Promise<Order[]>{
        return await this.orderRepository.find({
            where: {orderStatus: OrderStatus.CANCELLED},
            relations: ['user', 'orderItems'],
            order: {createdAt: 'DESC'}
        })
    }
}