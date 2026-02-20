import { Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../user/user.entity";
import { Product } from "../product/product.entity";

@Entity('favorites')
export class Favorite {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => User, user => user.favorites, {onDelete: 'CASCADE'})
    user: User

    @ManyToOne(() => Product, product => product.favorites, {onDelete: 'CASCADE'})
    product: Product

}