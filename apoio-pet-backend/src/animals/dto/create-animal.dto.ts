import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { AnimalStatus } from '../../common/enums/animal-status.enum';

export class CreateAnimalDto {
  @ApiProperty({ example: 'Rex' })
  @IsString()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @ApiProperty({ example: 3 })
  @IsInt({ message: 'Idade deve ser um número inteiro' })
  @Min(0, { message: 'Idade não pode ser negativa' })
  @IsNotEmpty({ message: 'Idade é obrigatória' })
  idade: number;

  @ApiProperty({ example: 'Cachorro dócil e brincalhão' })
  @IsString()
  @IsNotEmpty({ message: 'Descrição é obrigatória' })
  descricao: string;

  @ApiProperty({ example: 'https://example.com/imagem.jpg', required: false })
  @IsString()
  @IsOptional()
  imagem?: string;

  @ApiProperty({ enum: AnimalStatus, example: AnimalStatus.DISPONIVEL })
  @IsEnum(AnimalStatus, { message: 'Status inválido' })
  @IsOptional()
  status?: AnimalStatus;
}
