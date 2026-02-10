import  {Column, CreateDateColumn, Entity, ManyToMany, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn} from 'typeorm'
import { OrderStatus } from '../../enums/enums';
import { User } from '../user/user.entity';
import { OrderItem } from '../order_item/order_item.entity';
import { Payment } from '../payment/payment.entity';

@Entity('orders')
export class Order {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    orderNumber!: string;

    @Column({type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING})
    orderStatus!: OrderStatus;

    @Column('decimal', {precision: 10, scale: 2})
    totalAmount!: number;

    @Column()
    shippingAddress!: string;

    @CreateDateColumn()
    createdAt!: Date;
    
    @UpdateDateColumn()
    updatedAt!: Date;

    @ManyToOne(() => User, user => user.orders)
    user!: User;

    @OneToMany(() => OrderItem, orderItem => orderItem.order, {cascade: true})
    orderItems!: OrderItem[];

    @OneToOne(() => Payment, payment => payment.order)
    payment!: Payment;
}