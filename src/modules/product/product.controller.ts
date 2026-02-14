import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { ProductService } from "./product.service";
import { CreateProductDto } from "./dtos/create-product.dto";
import { Product } from "./product.entity";
import { UpdateProductDto } from "./dtos/update-product.dto";
import { AuthGuard } from "@nestjs/passport";
import { UserRole } from "../../enums/enums";
import { Roles } from "../../auth/custom_decorators/roles.decorator";
import { RolesGuard } from "../../guards/role.guard";
import { QueryFilterDto } from "./dtos/query-filter.dto";

@Controller('products')
export class ProductController{
    constructor(private productService: ProductService){}

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Post()
    async createProducts(@Body() createProductDto: CreateProductDto): Promise<Product>{
       return await this.productService.create(createProductDto);
    }

    @Get()
    async getProducts(@Query() queryDto: QueryFilterDto){
        return await this.productService.findAll( queryDto);
    }

    @Get(':id')
    async getProduct(
        @Param('id') id: string
    ): Promise<Product>{
        return await this.productService.findOne(id);
    }

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Patch(':id')
    async updateProduct(
        @Param('id') id: string,
        @Body() updateProductDto: UpdateProductDto
    ): Promise<Product>{
        return await this.productService.updateProduct(id, updateProductDto)
    }

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Delete(':id')
    async removeProduct(
        @Param('id') id: string
    ){
        await this.productService.removeProduct(id)
    }

}