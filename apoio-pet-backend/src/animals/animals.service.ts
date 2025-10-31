import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Animal } from './entities/animal.entity';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';
import { AnimalStatus } from '../common/enums/animal-status.enum';

@Injectable()
export class AnimalsService {
  constructor(
    @InjectRepository(Animal)
    private animalsRepository: Repository<Animal>,
  ) {}

  async create(createAnimalDto: CreateAnimalDto): Promise<Animal> {
    const animal = this.animalsRepository.create(createAnimalDto);
    return this.animalsRepository.save(animal);
  }

  async findAll(): Promise<Animal[]> {
    return this.animalsRepository.find();
  }

  async findAvailable(): Promise<Animal[]> {
    return this.animalsRepository.find({
      where: { status: AnimalStatus.DISPONIVEL },
    });
  }

  async findOne(id: string): Promise<Animal> {
    const animal = await this.animalsRepository.findOne({ where: { id } });
    if (!animal) {
      throw new NotFoundException('Animal não encontrado');
    }
    return animal;
  }

  async update(id: string, updateAnimalDto: UpdateAnimalDto): Promise<Animal> {
    const animal = await this.findOne(id);
    Object.assign(animal, updateAnimalDto);
    return this.animalsRepository.save(animal);
  }

  async remove(id: string): Promise<void> {
    const animal = await this.findOne(id);
    await this.animalsRepository.remove(animal);
  }
}
