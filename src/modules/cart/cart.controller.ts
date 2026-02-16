import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, UseGuards } from "@nestjs/common";
import { CartService } from "./cart.service";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../../auth/custom_decorators/get-user.decorator";
import { User } from "../user/user.entity";
import { AddToCartDto } from "./dtos/addToCart.dto";
import { UpdateItemDto } from "./dtos/updateItem.dto";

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

    @Delete('item/:cartItemId')
    async removeItem(
        @GetUser() user: User,
        @Param('cartItemId', ParseUUIDPipe) cartItemId: string
    ){
        await this.cartService.removeItem(user, cartItemId);
        return {message: 'Product removed form cart'}
    }

    @Patch('item/:cartItemId')
    async updateQuantity(
        @GetUser() user: User,
        @Body() updateQuantity: UpdateItemDto,
        @Param('cartItemId') cartItemId: string,
    ){
        return await this.cartService.updateQuantity({user, updateQuantity, cartItemId})
    }


}