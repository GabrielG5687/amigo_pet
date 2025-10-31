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
import { AnimalsService } from './animals.service';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Animais')
@Controller('animals')
export class AnimalsController {
  constructor(private readonly animalsService: AnimalsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cadastrar novo animal (Protegido)' })
  @ApiResponse({ status: 201, description: 'Animal cadastrado com sucesso' })
  create(@Body() createAnimalDto: CreateAnimalDto) {
    return this.animalsService.create(createAnimalDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os animais (Público)' })
  @ApiResponse({ status: 200, description: 'Lista de animais' })
  findAll() {
    return this.animalsService.findAll();
  }

  @Get('available')
  @ApiOperation({ summary: 'Listar animais disponíveis para adoção (Público)' })
  @ApiResponse({ status: 200, description: 'Lista de animais disponíveis' })
  findAvailable() {
    return this.animalsService.findAvailable();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar animal por ID (Público)' })
  @ApiResponse({ status: 200, description: 'Animal encontrado' })
  @ApiResponse({ status: 404, description: 'Animal não encontrado' })
  findOne(@Param('id') id: string) {
    return this.animalsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar animal (Protegido)' })
  @ApiResponse({ status: 200, description: 'Animal atualizado com sucesso' })
  update(@Param('id') id: string, @Body() updateAnimalDto: UpdateAnimalDto) {
    return this.animalsService.update(id, updateAnimalDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Deletar animal (Protegido)' })
  @ApiResponse({ status: 200, description: 'Animal deletado com sucesso' })
  remove(@Param('id') id: string) {
    return this.animalsService.remove(id);
  }
}
