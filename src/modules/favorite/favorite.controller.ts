import { Controller, Delete, Get, Param, Post, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../../auth/custom_decorators/get-user.decorator";
import { User } from "../user/user.entity";
import { FavoriteService } from "./favorite.service";
import { Product } from "../product/product.entity";

@Controller('favorites')
@UseGuards(AuthGuard('jwt'))
export class FavoriteController{
    constructor(private readonly favoriteService: FavoriteService){}

    @Get()
    async getFavorites(
        @GetUser() user: User
    ): Promise<Product[]>{
        return await this.favoriteService.getFavorites(user);
    }


    @Delete()
    async clearFavorites(@GetUser() user: User){
        return await this.favoriteService.clearFavorites(user)
    }


    @Post('add/:id')
    async addToFavorites(
        @GetUser() user: User,
        @Param('id') id: string
    ){
        return await this.favoriteService.addToFavorite(user, id)
    }


    @Delete('delete/:id')
    async removeFromFavorites(
        @GetUser() user: User,
        @Param('id') id: string
    ){
        return await this.favoriteService.removeFromFavorites(user, id)
    }

    

}