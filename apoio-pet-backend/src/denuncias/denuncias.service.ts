import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Denuncia } from './entities/denuncia.entity';
import { CreateDenunciaDto } from './dto/create-denuncia.dto';
import { UpdateDenunciaDto } from './dto/update-denuncia.dto';

@Injectable()
export class DenunciasService {
  constructor(
    @InjectRepository(Denuncia)
    private denunciasRepository: Repository<Denuncia>,
  ) { }

  async create(createDenunciaDto: CreateDenunciaDto): Promise<Denuncia> {
    const denuncia = this.denunciasRepository.create(createDenunciaDto);
    return this.denunciasRepository.save(denuncia);
  }

  async findAll(): Promise<Denuncia[]> {
    return this.denunciasRepository.find();
  }

  async findOne(id: string): Promise<Denuncia> {
    const denuncia = await this.denunciasRepository.findOne({ where: { id } });
    if (!denuncia) {
      throw new NotFoundException('Denúncia não encontrada');
    }
    return denuncia;
  }

  async update(id: string, updateDenunciaDto: UpdateDenunciaDto): Promise<Denuncia> {
    const denuncia = await this.findOne(id);
    Object.assign(denuncia, updateDenunciaDto);
    return this.denunciasRepository.save(denuncia);
  }

  async remove(id: string): Promise<void> {
    const denuncia = await this.findOne(id);
    await this.denunciasRepository.remove(denuncia);
  }
}
