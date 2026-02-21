import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateOrderDto{
    @ApiProperty({ example: 'Tbilisi. Tashkenti Street. N23.', description: 'User address'})
    @IsString()
    @IsNotEmpty()
    shippingAddress: string;
}