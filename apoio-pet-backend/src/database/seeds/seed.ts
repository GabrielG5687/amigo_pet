import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../../users/entities/user.entity';
import { Animal } from '../../animals/entities/animal.entity';
import { UserRole } from '../../common/enums/user-role.enum';
import { AnimalStatus } from '../../common/enums/animal-status.enum';

async function seed() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'ep-round-frost-ahdiyq87-pooler.c-3.us-east-1.aws.neon.tech',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'neondb_owner',
    password: process.env.DB_PASSWORD || 'npg_WDrglJIz9Ns7',
    database: process.env.DB_DATABASE || 'neondb',
    entities: [User, Animal],
    synchronize: false,
    ssl: {
      rejectUnauthorized: false,
    },
  });

  await dataSource.initialize();

  console.log('🌱 Iniciando seed do banco de dados...\n');

  // Criar usuários
  const userRepository = dataSource.getRepository(User);

  const hashedPassword = await bcrypt.hash('admin123', 10);

  const admin = userRepository.create({
    email: 'admin@apoiopet.com',
    nome: 'Administrador',
    senha: hashedPassword,
    role: UserRole.ADMIN,
    telefone: '(11) 99999-9999',
  });

  const voluntario1 = userRepository.create({
    email: 'voluntario1@apoiopet.com',
    nome: 'João Silva',
    senha: await bcrypt.hash('voluntario123', 10),
    role: UserRole.VOLUNTARIO,
    telefone: '(11) 98888-8888',
  });

  const voluntario2 = userRepository.create({
    email: 'voluntario2@apoiopet.com',
    nome: 'Maria Santos',
    senha: await bcrypt.hash('voluntario123', 10),
    role: UserRole.VOLUNTARIO,
    telefone: '(11) 97777-7777',
  });

  await userRepository.save([admin, voluntario1, voluntario2]);
  console.log('✅ Usuários criados com sucesso!');
  console.log('   - Admin: admin@apoiopet.com / admin123');
  console.log('   - Voluntário 1: voluntario1@apoiopet.com / voluntario123');
  console.log('   - Voluntário 2: voluntario2@apoiopet.com / voluntario123\n');

  // Criar animais
  const animalRepository = dataSource.getRepository(Animal);

  const animal1 = animalRepository.create({
    nome: 'Rex',
    idade: 3,
    descricao: 'Cachorro dócil e brincalhão, adora crianças',
    imagem: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb',
    status: AnimalStatus.DISPONIVEL,
  });

  const animal2 = animalRepository.create({
    nome: 'Mimi',
    idade: 2,
    descricao: 'Gatinha carinhosa e tranquila',
    imagem: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba',
    status: AnimalStatus.DISPONIVEL,
  });

  const animal3 = animalRepository.create({
    nome: 'Thor',
    idade: 5,
    descricao: 'Cachorro de grande porte, muito protetor',
    imagem: 'https://images.unsplash.com/photo-1568572933382-74d440642117',
    status: AnimalStatus.RESGATADO,
  });

  await animalRepository.save([animal1, animal2, animal3]);
  console.log('✅ Animais criados com sucesso!');
  console.log('   - Rex (disponível)');
  console.log('   - Mimi (disponível)');
  console.log('   - Thor (resgatado)\n');

  await dataSource.destroy();
  console.log('🎉 Seed concluído com sucesso!\n');
}

seed().catch((error) => {
  console.error('❌ Erro ao executar seed:', error);
  process.exit(1);
});
