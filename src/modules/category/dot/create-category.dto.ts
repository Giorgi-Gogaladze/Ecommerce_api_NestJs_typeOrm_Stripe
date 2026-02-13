import { IsNotEmpty, IsOptional, IsString, IsUrl, ValidateIf} from "class-validator";

export class CreateCategoryDto{
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsString()
    @IsNotEmpty()
    slug: string;

    @IsOptional()
    @ValidateIf((o) => o.imageUrl !== '')
    @IsUrl()
    imageUrl: string;
}