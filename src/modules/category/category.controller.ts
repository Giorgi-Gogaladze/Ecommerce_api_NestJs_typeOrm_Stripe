import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { CategoryService } from "./category.service";
import { CreateCategoryDto } from "./dot/create-category.dto";
import { UpdateCategoryDto } from "./dot/update-category.dto";
import { AuthGuard } from "@nestjs/passport";
import { RolesGuard } from "../../guards/role.guard";
import { UserRole } from "../../enums/enums";
import { Roles } from "../../auth/custom_decorators/roles.decorator";
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";

@Controller('category')
export class CategoryController{
    constructor(private readonly categoryService: CategoryService){}


    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Post()
    @ApiBearerAuth('token')
    @ApiOperation({ summary: 'ADMIN ONLY: Create a new product category' })
    @ApiResponse({ status: 201, description: 'Category created successfully.' })
    @ApiResponse({ status: 403, description: 'Forbidden: Admin role required.' })
    async create(@Body() createCategoryDto: CreateCategoryDto){
        return await this.categoryService.create(createCategoryDto);
    }

    @Get()
    @ApiOperation({ summary: 'Public: List all categories' })
    async getAll(){
       return await this.categoryService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Public: Get a single category by ID' })
    @ApiParam({ name: 'id', description: 'The UUID or ID of the category' })
    async getOne(@Param('id') id: string ){
        return await this.categoryService.findOne(id)
    }

    @ApiBearerAuth('token')
    @ApiOperation({ summary: 'ADMIN ONLY: Delete a category' })
    @ApiResponse({ status: 403, description: 'Forbidden: Admin role required.' })
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Delete(':id')
    remove(@Param('id') id: string){
        return this.categoryService.remove(id);
    }

    @ApiBearerAuth('token')
    @ApiOperation({ summary: 'ADMIN ONLY: Update category name or details' })
    @ApiResponse({ status: 403, description: 'Forbidden: Admin role required.' })
    @UseGuards(AuthGuard('jwt'),  RolesGuard)
    @Roles(UserRole.ADMIN)
    @Patch(':id')
    async update(
        @Body() updateCategoryDto: UpdateCategoryDto,
        @Param('id') id: string
    ){
        return await this.categoryService.update(updateCategoryDto, id)
    }
}