import { Controller, Delete, Get, Post, UseGuards } from "@nestjs/common";
import { CartService } from "./cart.service";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../../auth/custom_decorators/get-user.decorator";
import { User } from "../user/user.entity";
import { CartItem } from "../cart_item/cart_item.entity";

@Controller('cart')
@UseGuards(AuthGuard('jwt'))
export class Cartcontroller{
    constructor(private readonly cartService: CartService){}

    @Get()
    async getCart(@GetUser() user: User){
        return await this.cartService.getCart(user);
    }

    @Post()
    async addItem(
        @GetUser()  user: User,
        productId: string,
        quantity: number
    ){return await this.cartService.addItem(user, productId, quantity)}

    @Delete()
    async clearCart(@GetUser() user: User){
        return await this.cartService.clearCart(user)
    }

}