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
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";

@Controller('products')
export class ProductController{
    constructor(private productService: ProductService){}

    @ApiBearerAuth('token')
    @ApiOperation({ summary: 'ADMIN ONLY: Create a new product' })
    @ApiResponse({ status: 201, description: 'Product created successfully.' })
    @ApiResponse({ status: 403, description: 'Forbidden: Admin role required.' })
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Post()
    async createProducts(@Body() createProductDto: CreateProductDto): Promise<Product>{
       return await this.productService.create(createProductDto);
    }

    @Get()
    @ApiOperation({ summary: 'Public: View all products with filters' })
    async getProducts(@Query() queryDto: QueryFilterDto){
        return await this.productService.findAll( queryDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Public: Get a specific product by ID' })
    @ApiParam({ name: 'id', description: 'The UUID of the product' })
    async getProduct(
        @Param('id') id: string
    ): Promise<Product>{
        return await this.productService.findOne(id);
    }

    @ApiBearerAuth('token')
    @ApiOperation({ summary: 'ADMIN ONLY: Update product details' })
    @ApiResponse({ status: 403, description: 'Forbidden: Admin role required.' })
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Patch(':id')
    async updateProduct(
        @Param('id') id: string,
        @Body() updateProductDto: UpdateProductDto
    ): Promise<Product>{
        return await this.productService.updateProduct(id, updateProductDto)
    }

    @ApiBearerAuth('token')
    @ApiOperation({ summary: 'ADMIN ONLY: Permanently remove a product' })
    @ApiResponse({ status: 403, description: 'Forbidden: Admin role required.' })
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Delete(':id')
    async removeProduct(
        @Param('id') id: string
    ){
        await this.productService.removeProduct(id)
    }

}