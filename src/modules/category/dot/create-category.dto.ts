import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString, IsUrl, ValidateIf} from "class-validator";

export class CreateCategoryDto{
    @ApiProperty({example: 'phones', description:'Category name'})
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ description:'Category description'})
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({example: 'apple-phones', description:'Category slug'})
    @IsString()
    @IsNotEmpty()
    slug: string;

    @ApiProperty()
    @IsOptional()
    @ValidateIf((o) => o.imageUrl !== '')
    @IsUrl()
    imageUrl: string;
}