import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Category } from '../category/category.entity';
import { CartItem } from '../cart/cart_item.entity';
import { OrderItem } from '../order/order_item.entity';
import { Favorite } from '../favorite/favorite.entity';

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column('decimal', {precision: 10, scale: 2})
    price: number;

    @Column()
    stock: number;

    @Column({ unique: true })
    sku: string;

    @Column({nullable: true})
    imageUrl: string;

    @Column({type: 'simple-array', nullable: true})
    images?: string[];

    @Column({ default: true })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @ManyToOne(() => Category, category => category.products)
    category: Category;

    @OneToMany(() => CartItem, cartItem => cartItem.product)
    cartItems: CartItem[];

    @OneToMany(()=> OrderItem, orderItem => orderItem.product)
    orderItems: OrderItem[];

    @OneToMany(() => Favorite, favorite => favorite.product)
    favorites: Favorite[]
}

