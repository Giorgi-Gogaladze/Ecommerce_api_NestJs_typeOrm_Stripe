import { Controller, Delete, Get, Param, Post, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../../auth/custom_decorators/get-user.decorator";
import { User } from "../user/user.entity";
import { FavoriteService } from "./favorite.service";
import { Product } from "../product/product.entity";
import { ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";

@Controller('favorites')
@UseGuards(AuthGuard('jwt'))
export class FavoriteController{
    constructor(private readonly favoriteService: FavoriteService){}

    @ApiOperation({summary: 'GEt your favorite products list'})
    @ApiResponse({ status: 200, description: 'Returns an array of favorite products.' })
    @Get()
    async getFavorites(
        @GetUser() user: User
    ): Promise<Product[]>{
        return await this.favoriteService.getFavorites(user);
    }

    @ApiOperation({ summary: 'Remove all products from your favorites list' })
    @Delete()
    async clearFavorites(@GetUser() user: User){
        return await this.favoriteService.clearFavorites(user)
    }


    @ApiOperation({ summary: 'Add a specific product to your favorites' })
    @ApiParam({ name: 'id', description: 'The UUID of the product to favorite' })
    @Post('add/:id')
    async addToFavorites(
        @GetUser() user: User,
        @Param('id') id: string
    ){
        return await this.favoriteService.addToFavorite(user, id)
    }

    @ApiOperation({ summary: 'Remove a specific product from your favorites' })
    @ApiParam({ name: 'id', description: 'The UUID of the product to remove' }) 
    @Delete('delete/:id')
    async removeFromFavorites(
        @GetUser() user: User,
        @Param('id') id: string
    ){
        return await this.favoriteService.removeFromFavorites(user, id)
    }

    

}