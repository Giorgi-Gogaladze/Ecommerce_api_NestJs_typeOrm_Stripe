import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUrl, IsUUID, Min, ValidateIf } from "class-validator";

export class CreateProductDto {
    @ApiProperty({ example: 'Macbook M3 pro', description: 'Product name'})
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ description: 'Product description'})
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({description: 'Product price'})
    @IsNumber({maxDecimalPlaces: 2})
    @IsNotEmpty()
    @IsPositive()
    price: number;

    @ApiProperty({ example: 150 , description: 'Product stock amount'})
    @IsNumber()
    @Min(0)
    stock: number;

    @ApiProperty()
    @IsOptional()
    @IsUrl()
    @ValidateIf((o) => o.imageUrl !== '')
    imageUrl?: string;

    @ApiProperty()
    @IsArray()
    @IsString({each: true})
    @IsOptional()
    images?: string[];

    @ApiProperty({ description: 'ID of the category that the product belongs to '})
    @IsNotEmpty()
    @IsUUID()
    categoryId: string;

    @ApiProperty({ example: 'kfsdlfjsdklafasl', description: '(Stock Keeping Unit) product unique code'})
    @IsString()
    @IsNotEmpty()
    sku: string;
}