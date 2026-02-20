import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Favorite } from "./favorite.entity";
import { Repository } from "typeorm";
import { User } from "../user/user.entity";
import { Product } from "../product/product.entity";

@Injectable()
export class FavoriteService{
    @InjectRepository(Favorite)
    private readonly favoriteRepo: Repository<Favorite>

    async addToFavorite(user: User, productId: string){
        const existing = await this.favoriteRepo.findOne({
            where: {user: {id: user.id}, product: {id: productId}}
        })

        if (existing) {
            return { message: 'Product already in favorites' };
        }

        const newFav = this.favoriteRepo.create({
            user: user,
            product: {id: productId} as any
        });

        await this.favoriteRepo.save(newFav);
        return { message: 'Product added to favorites' };
    }

    async getFavorites(user: User): Promise<Product[]>{
        const favorites = await this.favoriteRepo.find({
            where: {user: {id: user.id}},
            relations: ['product']
        });

        if(favorites.length === 0){
            throw new NotFoundException("You have not any favorites")
        }
        return favorites.map((f) => f.product);
    }

    async removeFromFavorites(user: User, productId: string){
        const favorite = await this.favoriteRepo.findOne({
            where: {user: {id: user.id}, product: {id: productId}},
        });

        if(!favorite){
            throw new NotFoundException('Product aint in the favorites!')
        }

        await this.favoriteRepo.delete(favorite.id);
        return {message: 'Product removed successfully!'}
    }

    async clearFavorites(user: User){
        const result = await this.favoriteRepo.delete({
            user: {id: user.id}
        });

        return {
            message: 'Favotires list cleared successfully',
            deleteCount: result.affected
        }
    }
}