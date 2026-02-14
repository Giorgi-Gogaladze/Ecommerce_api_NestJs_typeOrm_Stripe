import { IsString, Min } from "class-validator";

export class AddToCartDto {
    @IsString()
    productId: string;

    @IsString()
    @Min(1)
    quantity: number;
}