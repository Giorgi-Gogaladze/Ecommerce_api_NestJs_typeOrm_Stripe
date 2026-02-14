import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "./product.entity";
import { Repository } from "typeorm";
import { CreateProductDto } from "./dtos/create-product.dto";
import { Category } from "../category/category.entity";
import { UpdateProductDto } from "./dtos/update-product.dto";
import { QueryFilterDto } from "./dtos/query-filter.dto";

@Injectable()
export class ProductService{
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>
    ){}

    async create(createProductDto: CreateProductDto): Promise<Product> {
    const { categoryId, ...productData } = createProductDto;

    const category = await this.categoryRepository.findOneBy({ id: categoryId });
    if (!category) throw new NotFoundException('Category not found!');

    const product = this.productRepository.create({
        ...productData,
        category,
    });

    try {
        return await this.productRepository.save(product);
    } catch (error: any) {
        if (error.code === '23505') { 
            throw new ConflictException('SKU already exists');
        }
        throw error;
    }
}

    async findAll(queryDto: QueryFilterDto){
        const {category, limit, maxPrice, minPrice, page, search, sortBy, sortOrder} = queryDto
        
        const query = this.productRepository.createQueryBuilder('product')
        .leftJoin('product.category', 'category')
        .select([
            'product',
            'category.id',
            'category.name', 
            'category.description',
            'category.slug'
        ])
        .where('product.isActive = :active', {active: true})

        if(search){
            query.andWhere(
                '(product.name ILIKE :search OR product.description ILIKE :search)',
                {search: `%${search}%`}
            )
        }

        if(category){
            query.andWhere('category.slug = :category', {category});
        }
        if(minPrice){
            query.andWhere('product.price >= :minPrice', {minPrice});
        }
        if(maxPrice){
            query.andWhere('product.price <= :maxPrice', {maxPrice});
        }

        const validSortingFields = ['price', 'createdAt'];
        const finalSortBy = validSortingFields.includes(sortBy) ? `product.${sortBy}` : 'product.createdAt';
        query.orderBy(finalSortBy, sortOrder || 'ASC');

        const skippedItems = (page - 1) * limit;
        query.skip(skippedItems).take(limit);

        const [products, total] = await query.getManyAndCount();

        return {
            data: products,
            meta: {
                totalItems: total,
                currentPage: page,
                itemsPerPage: limit,
                totalPages: Math.ceil( total/limit)
            }
        }
    }

      
    async findOne(id: string): Promise<Product>{
        const product = await this.productRepository.findOne({
            where: {id},
            relations: ['category']
        });
        if(!product) throw new NotFoundException('Product not found!');
        return product;
    }


    async updateProduct(id: string, updateProductDto: UpdateProductDto): Promise<Product>{
        const product = await this.productRepository.findOneBy({id});
        if(!product) throw new NotFoundException('Product not found');

        const {categoryId, ...productData} = updateProductDto;

        if(categoryId){
            const category = await this.categoryRepository.findOneBy({id: categoryId});
            if(!category) throw new NotFoundException('Category not found');

            product.category = category;
        }

        Object.assign(product, productData);
        return await this.productRepository.save(product);
    }

    async removeProduct(id: string){
       const res = await this.productRepository.delete(id);

       if(res.affected === 0){
        throw new NotFoundException('Product not found!');
       }
    }

}