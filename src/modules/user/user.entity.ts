import { Entity, PrimaryGeneratedColumn, Index, Column, CreateDateColumn, UpdateDateColumn, OneToMany, OneToOne} from 'typeorm';
import { UserRole } from '../../enums/enums';
import { Order } from '../order/order.entity';
import { Cart } from '../cart/cart.entity';
import { Favorite } from '../favorite/favorite.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index({ unique: true })
  @Column({ length: 150 })
  email!: string;

  @Column({ select: false })
  password!: string;

  @Column({ length: 150 })
  firstName!: string;

  @Column({ length: 150 })
  lastName!: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role!: UserRole;

  @Column({ select: false , nullable: true })
  refreshToken!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => Order, order => order.user)
  orders!: Order[];

  @OneToOne(() => Cart, cart => cart.user)
  cart!: Cart;

  @OneToMany(() => Favorite, favorite => favorite.user )
  favorites: Favorite[]
}
