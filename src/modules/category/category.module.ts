import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Category } from "./category.entity";
import { CategoryService } from "./category.service";
import { CategoryController } from "./category.controller";
import { AuthGuard } from "@nestjs/passport";
import { AuthModule } from "../../auth/auth.module";

@Module({ 
    imports: [
        TypeOrmModule.forFeature([Category]),
        AuthModule,
    ],
    providers: [CategoryService],
    controllers: [CategoryController],
    exports: [TypeOrmModule, CategoryService]
})
export class CategoryModule {}