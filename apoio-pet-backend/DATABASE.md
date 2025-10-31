# 🗄️ Estrutura do Banco de Dados - Apoio Pet

## 📊 Diagrama ER (Entity Relationship)

```
┌─────────────────────────┐
│         USERS           │
├─────────────────────────┤
│ id (UUID) PK            │
│ email (VARCHAR) UNIQUE  │
│ nome (VARCHAR)          │
│ senha (VARCHAR)         │
│ role (ENUM)             │
│ telefone (VARCHAR)      │
│ createdAt (TIMESTAMP)   │
│ updatedAt (TIMESTAMP)   │
└─────────────────────────┘

┌─────────────────────────┐
│        ANIMALS          │
├─────────────────────────┤
│ id (UUID) PK            │
│ nome (VARCHAR)          │
│ idade (INTEGER)         │
│ descricao (TEXT)        │
│ imagem (VARCHAR)        │
│ status (ENUM)           │
│ createdAt (TIMESTAMP)   │
│ updatedAt (TIMESTAMP)   │
└─────────────────────────┘

┌─────────────────────────┐
│       DENUNCIAS         │
├─────────────────────────┤
│ id (UUID) PK            │
│ descricao (TEXT)        │
│ local (VARCHAR)         │
│ data (DATE)             │
│ status (ENUM)           │
│ createdAt (TIMESTAMP)   │
│ updatedAt (TIMESTAMP)   │
└─────────────────────────┘

┌─────────────────────────┐
│        DOACOES          │
├─────────────────────────┤
│ id (UUID) PK            │
│ nomeDoador (VARCHAR)    │
│ valor (DECIMAL)         │
│ itemDoado (VARCHAR)     │
│ data (DATE)             │
│ observacao (TEXT)       │
│ createdAt (TIMESTAMP)   │
│ updatedAt (TIMESTAMP)   │
└─────────────────────────┘
```

## 📋 Tabelas Detalhadas

### 1. USERS (Usuários)

Armazena informações dos usuários do sistema (admins e voluntários).

| Campo | Tipo | Restrições | Descrição |
|-------|------|------------|-----------|
| id | UUID | PRIMARY KEY | Identificador único |
| email | VARCHAR | UNIQUE, NOT NULL | Email do usuário |
| nome | VARCHAR | NOT NULL | Nome completo |
| senha | VARCHAR | NOT NULL | Hash bcrypt da senha |
| role | ENUM | NOT NULL, DEFAULT 'voluntario' | Papel do usuário |
| telefone | VARCHAR | NULLABLE | Telefone de contato |
| createdAt | TIMESTAMP | NOT NULL | Data de criação |
| updatedAt | TIMESTAMP | NOT NULL | Data de atualização |

#### Valores do ENUM role
- `admin`: Administrador do sistema
- `voluntario`: Voluntário da organização

#### Índices
- PRIMARY KEY: `id`
- UNIQUE: `email`

#### Exemplo de Registro
```sql
INSERT INTO users (id, email, nome, senha, role, telefone)
VALUES (
  'uuid-gerado',
  'admin@apoiopet.com',
  'Administrador',
  '$2b$10$hash_bcrypt_da_senha',
  'admin',
  '(11) 99999-9999'
);
```

### 2. ANIMALS (Animais)

Armazena informações dos animais disponíveis para adoção.

| Campo | Tipo | Restrições | Descrição |
|-------|------|------------|-----------|
| id | UUID | PRIMARY KEY | Identificador único |
| nome | VARCHAR | NOT NULL | Nome do animal |
| idade | INTEGER | NOT NULL | Idade em anos |
| descricao | TEXT | NOT NULL | Descrição do animal |
| imagem | VARCHAR | NULLABLE | URL da imagem |
| status | ENUM | NOT NULL, DEFAULT 'disponivel' | Status do animal |
| createdAt | TIMESTAMP | NOT NULL | Data de criação |
| updatedAt | TIMESTAMP | NOT NULL | Data de atualização |

#### Valores do ENUM status
- `disponivel`: Disponível para adoção
- `adotado`: Já foi adotado
- `resgatado`: Recém resgatado, em tratamento

#### Índices
- PRIMARY KEY: `id`
- INDEX: `status` (para filtrar animais disponíveis)

#### Exemplo de Registro
```sql
INSERT INTO animals (id, nome, idade, descricao, imagem, status)
VALUES (
  'uuid-gerado',
  'Rex',
  3,
  'Cachorro dócil e brincalhão',
  'https://example.com/rex.jpg',
  'disponivel'
);
```

### 3. DENUNCIAS (Denúncias)

Armazena denúncias de maus-tratos a animais.

| Campo | Tipo | Restrições | Descrição |
|-------|------|------------|-----------|
| id | UUID | PRIMARY KEY | Identificador único |
| descricao | TEXT | NOT NULL | Descrição da denúncia |
| local | VARCHAR | NOT NULL | Local do ocorrido |
| data | DATE | NOT NULL | Data do ocorrido |
| status | ENUM | NOT NULL, DEFAULT 'pendente' | Status da denúncia |
| createdAt | TIMESTAMP | NOT NULL | Data de criação |
| updatedAt | TIMESTAMP | NOT NULL | Data de atualização |

#### Valores do ENUM status
- `pendente`: Aguardando análise
- `em_analise`: Em análise pela equipe
- `resolvida`: Denúncia resolvida
- `arquivada`: Denúncia arquivada

#### Índices
- PRIMARY KEY: `id`
- INDEX: `status` (para filtrar por status)
- INDEX: `data` (para ordenar por data)

#### Exemplo de Registro
```sql
INSERT INTO denuncias (id, descricao, local, data, status)
VALUES (
  'uuid-gerado',
  'Animal abandonado em situação precária',
  'Rua das Flores, 123 - Centro',
  '2024-10-31',
  'pendente'
);
```

### 4. DOACOES (Doações)

Armazena informações sobre doações recebidas.

| Campo | Tipo | Restrições | Descrição |
|-------|------|------------|-----------|
| id | UUID | PRIMARY KEY | Identificador único |
| nomeDoador | VARCHAR | NOT NULL | Nome do doador |
| valor | DECIMAL(10,2) | NULLABLE | Valor em dinheiro |
| itemDoado | VARCHAR | NULLABLE | Descrição do item |
| data | DATE | NOT NULL | Data da doação |
| observacao | TEXT | NULLABLE | Observações adicionais |
| createdAt | TIMESTAMP | NOT NULL | Data de criação |
| updatedAt | TIMESTAMP | NOT NULL | Data de atualização |

#### Regras de Negócio
- Pelo menos um dos campos `valor` ou `itemDoado` deve ser preenchido
- `valor` deve ser >= 0

#### Índices
- PRIMARY KEY: `id`
- INDEX: `data` (para ordenar por data)

#### Exemplo de Registro (Dinheiro)
```sql
INSERT INTO doacoes (id, nomeDoador, valor, data, observacao)
VALUES (
  'uuid-gerado',
  'Maria Santos',
  100.50,
  '2024-10-31',
  'Doação mensal'
);
```

#### Exemplo de Registro (Item)
```sql
INSERT INTO doacoes (id, nomeDoador, itemDoado, data)
VALUES (
  'uuid-gerado',
  'João Silva',
  'Ração para cães 15kg',
  '2024-10-31'
);
```

## 🔗 Relacionamentos Futuros

Atualmente as tabelas são independentes, mas podem ser adicionados relacionamentos:

### Possíveis Relacionamentos

```sql
-- User → Animals (criador)
ALTER TABLE animals ADD COLUMN userId UUID;
ALTER TABLE animals ADD FOREIGN KEY (userId) REFERENCES users(id);

-- User → Denuncias (denunciante)
ALTER TABLE denuncias ADD COLUMN userId UUID;
ALTER TABLE denuncias ADD FOREIGN KEY (userId) REFERENCES users(id);

-- User → Doacoes (registrador)
ALTER TABLE doacoes ADD COLUMN userId UUID;
ALTER TABLE doacoes ADD FOREIGN KEY (userId) REFERENCES users(id);

-- Animal → Adocoes (histórico de adoções)
CREATE TABLE adocoes (
  id UUID PRIMARY KEY,
  animalId UUID REFERENCES animals(id),
  adotanteNome VARCHAR NOT NULL,
  adotanteEmail VARCHAR NOT NULL,
  adotanteTelefone VARCHAR,
  dataAdocao DATE NOT NULL,
  observacao TEXT,
  createdAt TIMESTAMP DEFAULT NOW()
);
```

## 📊 Consultas Úteis

### Listar todos os animais disponíveis
```sql
SELECT * FROM animals 
WHERE status = 'disponivel' 
ORDER BY createdAt DESC;
```

### Contar animais por status
```sql
SELECT status, COUNT(*) as total 
FROM animals 
GROUP BY status;
```

### Listar denúncias pendentes
```sql
SELECT * FROM denuncias 
WHERE status = 'pendente' 
ORDER BY data DESC;
```

### Total de doações em dinheiro
```sql
SELECT SUM(valor) as total_doacoes 
FROM doacoes 
WHERE valor IS NOT NULL;
```

### Listar doações do último mês
```sql
SELECT * FROM doacoes 
WHERE data >= CURRENT_DATE - INTERVAL '30 days' 
ORDER BY data DESC;
```

### Usuários por role
```sql
SELECT role, COUNT(*) as total 
FROM users 
GROUP BY role;
```

## 🔧 Manutenção do Banco

### Backup
```bash
# Backup completo
pg_dump -U postgres -d apoio_pet > backup_$(date +%Y%m%d).sql

# Backup apenas dados
pg_dump -U postgres -d apoio_pet --data-only > backup_data.sql

# Backup apenas schema
pg_dump -U postgres -d apoio_pet --schema-only > backup_schema.sql
```

### Restore
```bash
# Restore completo
psql -U postgres -d apoio_pet < backup.sql

# Restore apenas dados
psql -U postgres -d apoio_pet < backup_data.sql
```

### Limpar dados de teste
```sql
-- CUIDADO: Isso apaga todos os dados!
TRUNCATE TABLE users, animals, denuncias, doacoes CASCADE;
```

### Resetar sequências (se usar SERIAL)
```sql
-- Não necessário com UUID, mas útil se usar SERIAL
ALTER SEQUENCE users_id_seq RESTART WITH 1;
```

## 📈 Estatísticas

### Tamanho das tabelas
```sql
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

### Número de registros por tabela
```sql
SELECT 
  'users' as tabela, COUNT(*) as registros FROM users
UNION ALL
SELECT 'animals', COUNT(*) FROM animals
UNION ALL
SELECT 'denuncias', COUNT(*) FROM denuncias
UNION ALL
SELECT 'doacoes', COUNT(*) FROM doacoes;
```

## 🔐 Segurança

### Permissões Recomendadas

```sql
-- Criar usuário de aplicação (não usar postgres em produção)
CREATE USER apoio_pet_app WITH PASSWORD 'senha_segura';

-- Conceder permissões
GRANT CONNECT ON DATABASE apoio_pet TO apoio_pet_app;
GRANT USAGE ON SCHEMA public TO apoio_pet_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO apoio_pet_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO apoio_pet_app;
```

### Auditoria

Para adicionar auditoria, considere:
- Trigger para log de alterações
- Tabela de histórico
- Soft delete (deletedAt ao invés de DELETE)

## 🚀 Otimizações

### Índices Recomendados

```sql
-- Índice para busca de animais disponíveis
CREATE INDEX idx_animals_status ON animals(status);

-- Índice para busca de denúncias por status
CREATE INDEX idx_denuncias_status ON denuncias(status);

-- Índice para ordenação por data
CREATE INDEX idx_denuncias_data ON denuncias(data DESC);
CREATE INDEX idx_doacoes_data ON doacoes(data DESC);

-- Índice para busca de usuários por email (já existe UNIQUE)
-- CREATE INDEX idx_users_email ON users(email);
```

### Particionamento (Para grandes volumes)

```sql
-- Particionar denuncias por ano (exemplo)
CREATE TABLE denuncias_2024 PARTITION OF denuncias
FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');
```

## 📝 Migrations

Para produção, use migrations ao invés de `synchronize: true`:

```typescript
// src/database/migrations/1234567890-CreateTables.ts
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTables1234567890 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Criar tabelas
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Reverter criação
  }
}
```

## 🔍 Troubleshooting

### Conexão recusada
```bash
# Verificar se PostgreSQL está rodando
docker ps

# Ver logs do PostgreSQL
docker logs apoio-pet-postgres
```

### Tabelas não criadas
```bash
# Verificar se synchronize está true (apenas dev)
# Ou executar migrations
npm run migration:run
```

### Dados não aparecem
```sql
-- Verificar se há dados
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM animals;

-- Se não houver, executar seed
npm run seed
```

---

📊 Banco de dados estruturado e pronto para uso! 🐾
