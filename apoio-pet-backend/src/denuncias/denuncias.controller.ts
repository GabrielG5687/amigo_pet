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
import { DenunciasService } from './denuncias.service';
import { CreateDenunciaDto } from './dto/create-denuncia.dto';
import { UpdateDenunciaDto } from './dto/update-denuncia.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Denúncias')
@Controller('denuncias')
export class DenunciasController {
  constructor(private readonly denunciasService: DenunciasService) { }

  @Post()
  @ApiOperation({ summary: 'Cadastrar nova denúncia (Público - permite denúncias anônimas)' })
  @ApiResponse({ status: 201, description: 'Denúncia cadastrada com sucesso' })
  create(@Body() createDenunciaDto: CreateDenunciaDto) {
    return this.denunciasService.create(createDenunciaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as denúncias (Público)' })
  @ApiResponse({ status: 200, description: 'Lista de denúncias' })
  findAll() {
    return this.denunciasService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Buscar denúncia por ID (Protegido)' })
  @ApiResponse({ status: 200, description: 'Denúncia encontrada' })
  @ApiResponse({ status: 404, description: 'Denúncia não encontrada' })
  findOne(@Param('id') id: string) {
    return this.denunciasService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar denúncia (Protegido)' })
  @ApiResponse({ status: 200, description: 'Denúncia atualizada com sucesso' })
  update(@Param('id') id: string, @Body() updateDenunciaDto: UpdateDenunciaDto) {
    return this.denunciasService.update(id, updateDenunciaDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Deletar denúncia (Protegido)' })
  @ApiResponse({ status: 200, description: 'Denúncia deletada com sucesso' })
  remove(@Param('id') id: string) {
    return this.denunciasService.remove(id);
  }
}
