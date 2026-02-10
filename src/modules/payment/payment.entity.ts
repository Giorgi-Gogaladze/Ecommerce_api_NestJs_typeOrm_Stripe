import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn} from 'typeorm';
import { PaymentStatus } from '../../enums/enums';
import { Order } from '../order/order.entity';

@Entity('payments')
export class Payment {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column('decimal', { precision: 10, scale: 2 })
    amount!: number;

    @Column({type: 'enum', enum: PaymentStatus, default: PaymentStatus.PENDING})
    status!: PaymentStatus;

    @Column({ length: 3 })
    currency!: string;

    @Column({ length: 50 })
    paymentMethod!: string;

    @Column()
    transId!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @OneToOne(() => Order, order => order.payment)
    @JoinColumn()
    order!: Order;
}