import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { ProductService } from "./product.service";
import { CreateProductDto } from "./dtos/create-product.dto";
import { Product } from "./product.entity";
import { UpdateProductDto } from "./dtos/update-product.dto";

@Controller('products')
export class ProductController{
    constructor(private productService: ProductService){}

    @Post()
    async createProducts(@Body() createProductDto: CreateProductDto): Promise<Product>{
       return await this.productService.create(createProductDto);
    }

    @Get()
    async getProducts(): Promise<Product[]>{
        return await this.productService.findAll();
    }

    @Get(':id')
    async getProduct(
        @Param('id') id: string
    ): Promise<Product>{
        return await this.productService.findOne(id);
    }

    @Patch(':id')
    async updateProduct(
        @Param('id') id: string,
        @Body() updateProductDto: UpdateProductDto
    ): Promise<Product>{
        return await this.productService.updateProduct(id, updateProductDto)
    }

    @Delete(':id')
    async removeProduct(
        @Param('id') id: string
    ){
        await this.productService.removeProduct(id)
    }

}