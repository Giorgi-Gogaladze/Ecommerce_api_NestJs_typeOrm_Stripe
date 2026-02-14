import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Cart } from "./cart.entity";
import { Repository } from "typeorm";
import { User } from "../user/user.entity";
import { CartItem } from "../cart_item/cart_item.entity";
import { AddToCartDto } from "./dtos/addToCart.dto";

@Injectable()
export class CartService {
    constructor(
        @InjectRepository(Cart)
        private readonly cartRepository: Repository<Cart>,

        @InjectRepository(CartItem)
        private readonly cartItemRepository: Repository<CartItem>
    ){}

    async getCart(user: User): Promise<Cart>{
        let cart = await this.cartRepository.findOne({
            where: {
                user: {id: user.id},
                checkedOut: false
            },
            relations: ['cartItems', 'cartItems.product']
        });

        if(!cart){
            cart = await this.cartRepository.create({
                user: user,
                checkedOut: false,
                cartItems: []
            })
            await this.cartRepository.save(cart);
        }
        return cart;
    }


    async addItem(user: User, addToCartDto: AddToCartDto){
        const {productId, quantity} = addToCartDto;
        const cart = await this.getCart(user);

        let item = await this.cartItemRepository.findOne({
            where: {cart: {id: cart.id}, product: {id: productId}}});

        if(item){
            item.quantity += quantity;
        } else {
            item = this.cartItemRepository.create({
               cart, 
               product: {id: productId} as any,
               quantity 
            })
        }
        return await this.cartItemRepository.save(item)
    }


    async clearCart(user: User): Promise<{message: string}>{
        const cart = await this.getCart(user);
        await this.cartItemRepository.delete({cart: {id: cart.id}});
        return {message: 'Cart cleared successfully'};
    }



    async removeItem(user: User, productId: string){
        const cart = await this.getCart(user);
        const res = await this.cartItemRepository.delete({
            cart: {id: cart.id},
            product: {id: productId}
        });
        if(res.affected === 0){
            throw new NotFoundException('Item not ofund in you cart');
        }
    }
    

    async updateQuantity(user: User, updateQuantity: AddToCartDto){
        const {productId, quantity} = updateQuantity;

        const cart = await this.getCart(user);
        let item = await this.cartItemRepository.findOne({
            where: {cart: {id: cart.id}, product: {id: productId}}});

        if (!item) throw new NotFoundException('Item not found');

        item.quantity = quantity;
        return await this.cartItemRepository.save(item);
    }
    
}