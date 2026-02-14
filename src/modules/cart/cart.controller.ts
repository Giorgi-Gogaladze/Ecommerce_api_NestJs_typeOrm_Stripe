import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, UseGuards } from "@nestjs/common";
import { CartService } from "./cart.service";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../../auth/custom_decorators/get-user.decorator";
import { User } from "../user/user.entity";
import { AddToCartDto } from "./dtos/addToCart.dto";

@Controller('cart')
@UseGuards(AuthGuard('jwt'))
export class Cartcontroller{
    constructor(private readonly cartService: CartService){}

    @Get()
    async getCart(@GetUser() user: User){
        return await this.cartService.getCart(user);
    }


    @Post('add')
    async addItem(
        @GetUser()  user: User,
        @Body() addToCartDto: AddToCartDto,
    ){return await this.cartService.addItem(user, addToCartDto)}


    @Delete()
    async clearCart(
        @GetUser() user: User){
        await this.cartService.clearCart(user);
    }

    @Delete('item/:productId')
    async removeItem(
        @GetUser() user: User,
        @Param('productId', ParseUUIDPipe) productId: string
    ){
        await this.cartService.removeItem(user, productId);
        return {message: 'Product removed form cart'}
    }

    @Patch('quantity')
    async updateQuantity(
        @GetUser() user: User,
        @Body() updateQuantity: AddToCartDto
    ){
        return await this.cartService.updateQuantity(user, updateQuantity)
    }


}