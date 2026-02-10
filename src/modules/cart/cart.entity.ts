import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../user/user.entity';
import { CartItem } from '../cart_item/cart_item.entity';

@Entity('carts')
export class Cart {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    checkedOut!: boolean;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @OneToOne(() => User, user => user.cart)
    @JoinColumn()
    user!: User;

    @OneToMany(() => CartItem, cartItem => cartItem.cart, {cascade: true})
    cartItems!: CartItem[];
}