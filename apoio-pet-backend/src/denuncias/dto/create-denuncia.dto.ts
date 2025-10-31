import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DenunciaStatus } from '../../common/enums/denuncia-status.enum';

export class CreateDenunciaDto {
  @ApiProperty({ example: 'Animal abandonado em situação precária' })
  @IsString()
  @IsNotEmpty({ message: 'Descrição é obrigatória' })
  descricao: string;

  @ApiProperty({ example: 'Rua das Flores, 123 - Centro' })
  @IsString()
  @IsNotEmpty({ message: 'Local é obrigatório' })
  local: string;

  @ApiProperty({ example: '2024-10-31' })
  @IsDateString({}, { message: 'Data inválida' })
  @IsNotEmpty({ message: 'Data é obrigatória' })
  data: Date;

  @ApiProperty({ enum: DenunciaStatus, example: DenunciaStatus.PENDENTE })
  @IsEnum(DenunciaStatus, { message: 'Status inválido' })
  @IsOptional()
  status?: DenunciaStatus;
}
