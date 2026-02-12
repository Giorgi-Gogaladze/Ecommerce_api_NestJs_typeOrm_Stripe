import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { CategoryService } from "./category.service";
import { CreateCategoryDto } from "./dot/create-category.dto";
import { UpdateCategoryDto } from "./dot/update-category.dto";
import { AuthGuard } from "@nestjs/passport";
import { RolesGuard } from "../../guards/role.guard";

@Controller('category')
export class CategoryController{
    constructor(private readonly categoryService: CategoryService){}

    @UseGuards(AuthGuard(), RolesGuard)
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

    @UseGuards(AuthGuard(), RolesGuard)
    @Delete(':id')
    remove(@Param('id') id: string){
        return this.categoryService.remove(id);
    }

    @UseGuards(AuthGuard(),  RolesGuard)
    @Patch(':id')
    async update(
        @Body() updateCategoryDto: UpdateCategoryDto,
        @Param('id') id: string
    ){
        return await this.categoryService.update(updateCategoryDto, id)
    }
}