import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumber, IsString, Min } from "class-validator";

export class AddToCartDto {
    @ApiProperty({ description: 'ID of the product that you want to add in cart'})
    @IsString()
    productId: string;

    @ApiProperty({ example: 2 , description: 'Product quantity'})
    @IsNumber()
    @Min(1)
    @Type(() => Number)
    quantity: number;
}