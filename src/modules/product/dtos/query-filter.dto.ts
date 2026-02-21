import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsEnum, IsInt, IsOptional, IsString, Min } from "class-validator";

export class QueryFilterDto {
    @ApiProperty({ example: 'laptop', description: 'Search by product name', required: false})
    @IsOptional()
    @IsString()
    search?: string;

    @ApiProperty({ example: 'electronics', description: 'Search by category', required: false})
    @IsOptional()
    @IsString()
    category?: string;

    @ApiProperty({ example: 120, description: 'Minimum price filter', required: false})
    @Type(() => Number)
    @IsOptional()
    @IsInt()
    minPrice?: number;
    
    @ApiProperty({ example: 200, description: 'Maximum price filter', required: false})
    @Type(() => Number)
    @IsOptional()
    @IsInt()
    maxPrice?: number; 

    @ApiProperty({ example: 'price', description: 'Field to sort by (price, createdAt)', required: false})
    @IsOptional()
    @IsString()
    sortBy: string;

    @ApiProperty({enum: ['ASC', 'DESC'], default: 'ASC', description: 'Order of sorting',  required: false})
    @IsOptional()
    @IsEnum(['ASC', 'DESC'])
    sortOrder?: 'ASC' | 'DESC' = 'ASC';

    @ApiProperty({example: 1, default: 1, description: 'Page number for pagination', required: false})
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1; 

    @ApiProperty({ example: 10, default: 10, description: 'Items per page', required: false })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    limit: number = 10;

}