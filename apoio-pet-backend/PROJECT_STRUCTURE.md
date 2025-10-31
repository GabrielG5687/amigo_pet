# 📁 Estrutura do Projeto - Apoio Pet Backend

```
apoio-pet-backend/
│
├── 📄 package.json                    # Dependências e scripts
├── 📄 tsconfig.json                   # Configuração TypeScript
├── 📄 nest-cli.json                   # Configuração NestJS CLI
├── 📄 .env                            # Variáveis de ambiente (não commitar)
├── 📄 .env.example                    # Exemplo de variáveis de ambiente
├── 📄 .gitignore                      # Arquivos ignorados pelo Git
├── 📄 docker-compose.yml              # Docker Compose para PostgreSQL
│
├── 📄 README.md                       # Documentação principal
├── 📄 QUICK_START.md                  # Guia de início rápido
├── 📄 API_STRUCTURE.md                # Estrutura da API
├── 📄 DEPLOY.md                       # Guia de deploy
├── 📄 api-examples.http               # Exemplos de requisições HTTP
│
├── 📂 src/                            # Código fonte
│   │
│   ├── 📄 main.ts                     # Arquivo principal (bootstrap)
│   ├── 📄 app.module.ts               # Módulo raiz da aplicação
│   │
│   ├── 📂 auth/                       # 🔐 Módulo de Autenticação
│   │   ├── 📄 auth.module.ts
│   │   ├── 📄 auth.controller.ts      # Endpoints: /auth/login, /auth/register
│   │   ├── 📄 auth.service.ts         # Lógica de autenticação JWT
│   │   │
│   │   ├── 📂 dto/
│   │   │   └── 📄 login.dto.ts        # DTO para login
│   │   │
│   │   ├── 📂 strategies/
│   │   │   └── 📄 jwt.strategy.ts     # Estratégia JWT do Passport
│   │   │
│   │   ├── 📂 guards/
│   │   │   ├── 📄 jwt-auth.guard.ts   # Guard de autenticação JWT
│   │   │   └── 📄 roles.guard.ts      # Guard de roles (admin/voluntario)
│   │   │
│   │   └── 📂 decorators/
│   │       └── 📄 roles.decorator.ts  # Decorator @Roles()
│   │
│   ├── 📂 users/                      # 👥 Módulo de Usuários
│   │   ├── 📄 users.module.ts
│   │   ├── 📄 users.controller.ts     # CRUD de usuários
│   │   ├── 📄 users.service.ts        # Lógica de negócio
│   │   │
│   │   ├── 📂 entities/
│   │   │   └── 📄 user.entity.ts      # Entidade User (TypeORM)
│   │   │
│   │   └── 📂 dto/
│   │       ├── 📄 create-user.dto.ts  # DTO para criar usuário
│   │       └── 📄 update-user.dto.ts  # DTO para atualizar usuário
│   │
│   ├── 📂 animals/                    # 🐾 Módulo de Animais
│   │   ├── 📄 animals.module.ts
│   │   ├── 📄 animals.controller.ts   # CRUD de animais
│   │   ├── 📄 animals.service.ts      # Lógica de negócio
│   │   │
│   │   ├── 📂 entities/
│   │   │   └── 📄 animal.entity.ts    # Entidade Animal (TypeORM)
│   │   │
│   │   └── 📂 dto/
│   │       ├── 📄 create-animal.dto.ts
│   │       └── 📄 update-animal.dto.ts
│   │
│   ├── 📂 denuncias/                  # 🚨 Módulo de Denúncias
│   │   ├── 📄 denuncias.module.ts
│   │   ├── 📄 denuncias.controller.ts # CRUD de denúncias
│   │   ├── 📄 denuncias.service.ts    # Lógica de negócio
│   │   │
│   │   ├── 📂 entities/
│   │   │   └── 📄 denuncia.entity.ts  # Entidade Denuncia (TypeORM)
│   │   │
│   │   └── 📂 dto/
│   │       ├── 📄 create-denuncia.dto.ts
│   │       └── 📄 update-denuncia.dto.ts
│   │
│   ├── 📂 doacoes/                    # 💰 Módulo de Doações
│   │   ├── 📄 doacoes.module.ts
│   │   ├── 📄 doacoes.controller.ts   # CRUD de doações
│   │   ├── 📄 doacoes.service.ts      # Lógica de negócio
│   │   │
│   │   ├── 📂 entities/
│   │   │   └── 📄 doacao.entity.ts    # Entidade Doacao (TypeORM)
│   │   │
│   │   └── 📂 dto/
│   │       ├── 📄 create-doacao.dto.ts
│   │       └── 📄 update-doacao.dto.ts
│   │
│   ├── 📂 common/                     # 🔧 Recursos Compartilhados
│   │   │
│   │   ├── 📂 enums/
│   │   │   ├── 📄 user-role.enum.ts   # Enum: admin, voluntario
│   │   │   ├── 📄 animal-status.enum.ts # Enum: disponivel, adotado, resgatado
│   │   │   └── 📄 denuncia-status.enum.ts # Enum: pendente, em_analise, etc
│   │   │
│   │   ├── 📂 filters/
│   │   │   └── 📄 http-exception.filter.ts # Filtro global de exceções
│   │   │
│   │   └── 📂 interceptors/
│   │       └── 📄 transform.interceptor.ts # Interceptor de resposta
│   │
│   └── 📂 database/
│       └── 📂 seeds/
│           └── 📄 seed.ts             # Script para popular o banco
│
├── 📂 test/                           # Testes E2E
│   ├── 📄 app.e2e-spec.ts
│   └── 📄 jest-e2e.json
│
└── 📂 dist/                           # Build de produção (gerado)
```

## 🎯 Descrição dos Módulos

### 🔐 Auth (Autenticação)
- **Responsabilidade**: Login, registro e validação JWT
- **Endpoints**: `/auth/login`, `/auth/register`
- **Tecnologias**: JWT, Passport, bcrypt

### 👥 Users (Usuários)
- **Responsabilidade**: Gerenciamento de usuários
- **Endpoints**: `/users/*`
- **Roles**: Admin (CRUD completo), Voluntário (leitura/atualização)

### 🐾 Animals (Animais)
- **Responsabilidade**: Gerenciamento de animais para adoção
- **Endpoints**: `/animals/*`
- **Público**: Listagem e visualização
- **Protegido**: Criação, edição e exclusão

### 🚨 Denuncias (Denúncias)
- **Responsabilidade**: Gerenciamento de denúncias de maus-tratos
- **Endpoints**: `/denuncias/*`
- **Protegido**: Todos os endpoints

### 💰 Doacoes (Doações)
- **Responsabilidade**: Gerenciamento de doações
- **Endpoints**: `/doacoes/*`
- **Público**: Listagem e visualização
- **Protegido**: Criação, edição e exclusão

### 🔧 Common (Compartilhado)
- **Enums**: Tipos enumerados usados em todo o projeto
- **Filters**: Tratamento global de erros
- **Interceptors**: Transformação de respostas

## 📊 Fluxo de Dados

```
Cliente (Frontend)
    ↓
Controller (Validação de entrada)
    ↓
Guard (Autenticação/Autorização)
    ↓
Service (Lógica de negócio)
    ↓
Repository (TypeORM)
    ↓
PostgreSQL (Banco de dados)
    ↓
Interceptor (Transformação de resposta)
    ↓
Cliente (Frontend)
```

## 🔄 Ciclo de Requisição

1. **Cliente** faz requisição HTTP
2. **CORS** valida origem
3. **ValidationPipe** valida DTO
4. **Guard** verifica autenticação (JWT)
5. **Guard** verifica autorização (Roles)
6. **Controller** recebe requisição
7. **Service** processa lógica de negócio
8. **Repository** acessa banco de dados
9. **Interceptor** transforma resposta
10. **Filter** captura erros (se houver)
11. **Cliente** recebe resposta

## 🗄️ Banco de Dados

### Tabelas

- **users**: Usuários do sistema
- **animals**: Animais para adoção
- **denuncias**: Denúncias de maus-tratos
- **doacoes**: Doações recebidas

### Relacionamentos

Atualmente não há relacionamentos entre tabelas, mas podem ser adicionados:

- User → Animals (criador)
- User → Denuncias (denunciante)
- User → Doacoes (registrador)

## 🔑 Conceitos Importantes

### DTOs (Data Transfer Objects)
- Validação de entrada
- Documentação automática (Swagger)
- Type safety

### Entities (Entidades)
- Mapeamento objeto-relacional (ORM)
- Definição de schema do banco
- Decorators do TypeORM

### Guards (Guardas)
- Autenticação (JWT)
- Autorização (Roles)
- Proteção de rotas

### Interceptors (Interceptadores)
- Transformação de resposta
- Logging
- Cache

### Filters (Filtros)
- Tratamento de exceções
- Respostas de erro padronizadas

## 📦 Dependências Principais

- **@nestjs/core**: Framework base
- **@nestjs/typeorm**: Integração TypeORM
- **@nestjs/jwt**: Autenticação JWT
- **@nestjs/passport**: Estratégias de autenticação
- **@nestjs/swagger**: Documentação automática
- **typeorm**: ORM para TypeScript
- **pg**: Driver PostgreSQL
- **bcrypt**: Hash de senhas
- **class-validator**: Validação de DTOs
- **class-transformer**: Transformação de objetos

## 🎨 Padrões de Código

- **Modular**: Cada feature em seu próprio módulo
- **DRY**: Código reutilizável em `common/`
- **SOLID**: Princípios de design orientado a objetos
- **Clean Code**: Código limpo e legível
- **Type Safety**: TypeScript em todo o projeto
