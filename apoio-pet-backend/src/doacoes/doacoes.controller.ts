import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { DoacoesService } from './doacoes.service';
import { CreateDoacaoDto } from './dto/create-doacao.dto';
import { UpdateDoacaoDto } from './dto/update-doacao.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Doações')
@Controller('doacoes')
export class DoacoesController {
  constructor(private readonly doacoesService: DoacoesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cadastrar nova doação (Protegido)' })
  @ApiResponse({ status: 201, description: 'Doação cadastrada com sucesso' })
  create(@Body() createDoacaoDto: CreateDoacaoDto) {
    return this.doacoesService.create(createDoacaoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as doações (Público)' })
  @ApiResponse({ status: 200, description: 'Lista de doações' })
  findAll() {
    return this.doacoesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar doação por ID (Público)' })
  @ApiResponse({ status: 200, description: 'Doação encontrada' })
  @ApiResponse({ status: 404, description: 'Doação não encontrada' })
  findOne(@Param('id') id: string) {
    return this.doacoesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar doação (Protegido)' })
  @ApiResponse({ status: 200, description: 'Doação atualizada com sucesso' })
  update(@Param('id') id: string, @Body() updateDoacaoDto: UpdateDoacaoDto) {
    return this.doacoesService.update(id, updateDoacaoDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Deletar doação (Protegido)' })
  @ApiResponse({ status: 200, description: 'Doação deletada com sucesso' })
  remove(@Param('id') id: string) {
    return this.doacoesService.remove(id);
  }
}
