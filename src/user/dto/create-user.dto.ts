import { IsOptional, IsString } from "class-validator";



export class CreateUserDto {
    @IsString()
    readonly surname: string;

    @IsString()
    readonly name: string;

    @IsString()
    @IsOptional()
    readonly patronymic: string;

    @IsString()
    readonly login: string;

    @IsString()
    readonly password: string;
}
