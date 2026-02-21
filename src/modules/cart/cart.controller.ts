import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, UseGuards } from "@nestjs/common";
import { CartService } from "./cart.service";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../../auth/custom_decorators/get-user.decorator";
import { User } from "../user/user.entity";
import { AddToCartDto } from "./dtos/addToCart.dto";
import { UpdateItemDto } from "./dtos/updateItem.dto";
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";

@ApiBearerAuth('token')
@ApiTags('cart')
@Controller('cart')
@UseGuards(AuthGuard('jwt'))
export class Cartcontroller{
    constructor(private readonly cartService: CartService){}

    @Get()
    @ApiOperation({ summary: 'Retrieve the current user\'s shopping cart' })
    async getCart(@GetUser() user: User){
        return await this.cartService.getCart(user);
    }


    @Post('add')
    @ApiOperation({ summary: 'Add a product to the cart' })
    async addItem(
        @GetUser()  user: User,
        @Body() addToCartDto: AddToCartDto,
    ){return await this.cartService.addItem(user, addToCartDto)}


    @Delete()
    @ApiOperation({ summary: 'Empty the entire shopping cart' })
    async clearCart(
        @GetUser() user: User){
        await this.cartService.clearCart(user);
    }

    @Delete('item/:cartItemId')
    @ApiOperation({ summary: 'Remove a specific item from the cart' })
    @ApiParam({ name: 'cartItemId', description: 'The UUID of the item in the cart' })
    async removeItem(
        @GetUser() user: User,
        @Param('cartItemId', ParseUUIDPipe) cartItemId: string
    ){
        await this.cartService.removeItem(user, cartItemId);
        return {message: 'Product removed form cart'}
    }

    @Patch('item/:cartItemId')
    @ApiOperation({ summary: 'Update the quantity of an item in the cart' })
    @ApiParam({ name: 'cartItemId', description: 'The UUID of the item to update' })
    async updateQuantity(
        @GetUser() user: User,
        @Body() updateQuantity: UpdateItemDto,
        @Param('cartItemId') cartItemId: string,
    ){
        return await this.cartService.updateQuantity({user, updateQuantity, cartItemId})
    }


}