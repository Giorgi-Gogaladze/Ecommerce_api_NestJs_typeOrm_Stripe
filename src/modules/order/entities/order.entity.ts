import  {Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn} from 'typeorm'
import { OrderStatus } from '../../../enums/enums';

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
}