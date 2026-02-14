import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUrl, IsUUID, Min, ValidateIf } from "class-validator";

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsNumber({maxDecimalPlaces: 2})
    @IsNotEmpty()
    @IsPositive()
    price: number;

    @IsNumber()
    @Min(0)
    stock: number;

    @IsOptional()
    @IsUrl()
    @ValidateIf((o) => o.imageUrl !== '')
    imageUrl?: string;

    @IsArray()
    @IsString({each: true})
    @IsOptional()
    images?: string[];

    @IsNotEmpty()
    @IsUUID()
    categoryId: string;

    @IsString()
    @IsNotEmpty()
    sku: string;
}