import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateDoacaoDto {
  @ApiProperty({ example: 'Maria Santos' })
  @IsString()
  @IsNotEmpty({ message: 'Nome do doador é obrigatório' })
  nomeDoador: string;

  @ApiProperty({ example: 100.50, required: false })
  @IsNumber({}, { message: 'Valor deve ser um número' })
  @Min(0, { message: 'Valor não pode ser negativo' })
  @IsOptional()
  valor?: number;

  @ApiProperty({ example: 'Ração para cães 15kg', required: false })
  @IsString()
  @IsOptional()
  itemDoado?: string;

  @ApiProperty({ example: '2024-10-31' })
  @IsDateString({}, { message: 'Data inválida' })
  @IsNotEmpty({ message: 'Data é obrigatória' })
  data: Date;

  @ApiProperty({ example: 'Doação mensal', required: false })
  @IsString()
  @IsOptional()
  observacao?: string;
}
