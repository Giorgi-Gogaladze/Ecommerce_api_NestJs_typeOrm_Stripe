import { IsOptional } from "class-validator";
import { isPromise } from "util/types";

export class QueryFilterDto {
    @IsOptional()
    search?: string;

    @IsOptional()
    categoryId?: string;

    @IsOptional()
    minPrice?: number;
    
    @IsOptional()
    maxPrice?: number; 

    @IsOptional()
    sortBy: string;

    @IsOptional()
    sortOrder?: 'ASC' | 'DESC' = 'ASC';

    @IsOptional()
    page: number = 1; 

    @IsOptional()
    limit: number = 10;

}