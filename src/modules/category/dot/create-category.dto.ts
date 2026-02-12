import { IsNotEmpty, IsString, IsUrl} from "class-validator";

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

    @IsUrl()
    iamgeUrl: string;
}