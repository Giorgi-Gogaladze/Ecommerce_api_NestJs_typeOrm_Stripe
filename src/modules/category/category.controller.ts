import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { CategoryService } from "./category.service";
import { CreateCategoryDto } from "./dot/create-category.dto";
import { UpdateCategoryDto } from "./dot/update-category.dto";
import { AuthGuard } from "@nestjs/passport";
import { RolesGuard } from "../../guards/role.guard";
import { UserRole } from "../../enums/enums";
import { Roles } from "../../auth/custom_decorators/roles.decorator";

@Controller('category')
export class CategoryController{
    constructor(private readonly categoryService: CategoryService){}

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Post()
    async create(@Body() createCategoryDto: CreateCategoryDto){
        return await this.categoryService.create(createCategoryDto);
    }

    @Get()
    async getAll(){
       return await this.categoryService.findAll();
    }

    @Get(':id')
    async getOne(@Param('id') id: string ){
        return await this.categoryService.findOne(id)
    }

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(UserRole.ADMIN)
    @Delete(':id')
    remove(@Param('id') id: string){
        return this.categoryService.remove(id);
    }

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