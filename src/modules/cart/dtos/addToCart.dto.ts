import { Type } from "class-transformer";
import { IsNumber, IsString, Min } from "class-validator";

export class AddToCartDto {
    @IsString()
    productId: string;

    @IsNumber()
    @Min(1)
    @Type(() => Number)
    quantity: number;
}