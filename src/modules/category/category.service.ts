import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Category } from "./category.entity";
import { Repository } from "typeorm";
import { CreateCategoryDto } from "./dot/create-category.dto";
import { UpdateCategoryDto } from "./dot/update-category.dto";

@Injectable()
export class CategoryService{
    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>
    ){}

    async create(createCategoryDto: CreateCategoryDto): Promise<Category>{
        try {
            const category = this.categoryRepository.create(createCategoryDto);
            return await this.categoryRepository.save(category)
        } catch (error: any) {
            if(error.code === '23505') throw new ConflictException('Slug or Category already exist')
            throw error;
        }
    }

    async findAll(): Promise<Category[]>{
        return await this.categoryRepository.find({where: {isActive: true}});
    }

    async findOne(id: string): Promise<Category>{
        const category = await this.categoryRepository.findOneBy({id});
        if(!category) throw new NotFoundException(`Category with ID ${id} not found`);
        return category;
    }

    async update(updateCategoryDto: UpdateCategoryDto, id: string): Promise<Category>{

        const category = await  this.categoryRepository.findOneBy({id});
        
        if(!category) throw new NotFoundException(`CAtegory with ID ${id} not exist`);

        Object.assign(category, updateCategoryDto);

        return await this.categoryRepository.save(category);

    }

    async remove(id: string){
        const res = await this.categoryRepository.delete(id);
        if(res.affected === 0) throw new NotFoundException('Category not found');
    }
}