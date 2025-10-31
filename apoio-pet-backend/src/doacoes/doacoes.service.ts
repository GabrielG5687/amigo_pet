import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doacao } from './entities/doacao.entity';
import { CreateDoacaoDto } from './dto/create-doacao.dto';
import { UpdateDoacaoDto } from './dto/update-doacao.dto';

@Injectable()
export class DoacoesService {
  constructor(
    @InjectRepository(Doacao)
    private doacoesRepository: Repository<Doacao>,
  ) {}

  async create(createDoacaoDto: CreateDoacaoDto): Promise<Doacao> {
    const doacao = this.doacoesRepository.create(createDoacaoDto);
    return this.doacoesRepository.save(doacao);
  }

  async findAll(): Promise<Doacao[]> {
    return this.doacoesRepository.find();
  }

  async findOne(id: string): Promise<Doacao> {
    const doacao = await this.doacoesRepository.findOne({ where: { id } });
    if (!doacao) {
      throw new NotFoundException('Doação não encontrada');
    }
    return doacao;
  }

  async update(id: string, updateDoacaoDto: UpdateDoacaoDto): Promise<Doacao> {
    const doacao = await this.findOne(id);
    Object.assign(doacao, updateDoacaoDto);
    return this.doacoesRepository.save(doacao);
  }

  async remove(id: string): Promise<void> {
    const doacao = await this.findOne(id);
    await this.doacoesRepository.remove(doacao);
  }
}
