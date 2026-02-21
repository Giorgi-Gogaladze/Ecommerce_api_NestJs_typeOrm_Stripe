import { ApiProperty } from "@nestjs/swagger";
import { IsInt, Min} from "class-validator";

export class UpdateItemDto {
    @ApiProperty({ example: 2, description: 'Update item quantity in the cart'})
    @IsInt()
    @Min(1)
    quantity: number;
}