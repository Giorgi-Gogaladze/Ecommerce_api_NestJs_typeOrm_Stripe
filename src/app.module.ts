import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';
import { configValidtionSchema } from '../config.schema';
import { UserModule } from './modules/user/user.module';
import { ProductModule } from './modules/product/product.module';
import { PaymentModule } from './modules/payment/payment.module';
import { OrderItemModule } from './modules/order_item/order_item.module';
import { OrderModule } from './modules/order/order.module';
import { CategoryModule } from './modules/category/category.module';
import { CartItemModule } from './modules/cart_item/cart_item.module';
import { CartModule } from './modules/cart/cart.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidtionSchema,
    }),
    DatabaseModule,
    UserModule,
    ProductModule, 
    PaymentModule,
    OrderItemModule,
    OrderModule,
    CategoryModule,
    CartItemModule,
    CartModule,
    AuthModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
