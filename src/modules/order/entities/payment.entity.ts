import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn} from 'typeorm';
import { PaymentStatus } from '../../../enums/enums';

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
    transitionId!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}