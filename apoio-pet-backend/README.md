# 🐾 Apoio Pet - Backend

Backend completo para plataforma de ações sociais de amparo a animais abandonados.

## 🧱 Tecnologias

- **NestJS** - Framework Node.js progressivo
- **TypeORM** - ORM para TypeScript e JavaScript
- **PostgreSQL** - Banco de dados relacional
- **JWT** - Autenticação via JSON Web Token
- **bcrypt** - Hash de senhas
- **Swagger** - Documentação automática da API
- **Class-validator** - Validação de dados

## 📦 Estrutura do Projeto

```
src/
├── main.ts                 # Arquivo principal da aplicação
├── app.module.ts           # Módulo raiz
├── auth/                   # Módulo de autenticação
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   ├── dto/
│   ├── guards/
│   ├── strategies/
│   └── decorators/
├── users/                  # Módulo de usuários
│   ├── users.controller.ts
│   ├── users.service.ts
│   ├── users.module.ts
│   ├── dto/
│   └── entities/
├── animals/                # Módulo de animais
│   ├── animals.controller.ts
│   ├── animals.service.ts
│   ├── animals.module.ts
│   ├── dto/
│   └── entities/
├── denuncias/              # Módulo de denúncias
│   ├── denuncias.controller.ts
│   ├── denuncias.service.ts
│   ├── denuncias.module.ts
│   ├── dto/
│   └── entities/
├── doacoes/                # Módulo de doações
│   ├── doacoes.controller.ts
│   ├── doacoes.service.ts
│   ├── doacoes.module.ts
│   ├── dto/
│   └── entities/
├── common/                 # Recursos compartilhados
│   ├── enums/
│   ├── filters/
│   └── interceptors/
└── database/
    └── seeds/              # Seeds para popular o banco
```

## 🚀 Como Executar

### 1. Instalar Dependências

```bash
cd apoio-pet-backend
npm install --legacy-peer-deps
```

> **Nota**: Use `--legacy-peer-deps` devido a conflitos de versão entre pacotes.

### 2. Configurar Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env` e configure as variáveis:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações do PostgreSQL.

### 3. Criar o Banco de Dados

Certifique-se de que o PostgreSQL está rodando e crie o banco de dados:

```sql
CREATE DATABASE apoio_pet;
```

### 4. Executar a Aplicação

```bash
# Modo desenvolvimento
npm run start:dev

# Modo produção
npm run build
npm run start:prod
```

A aplicação estará disponível em: `http://localhost:3000`

### 5. Popular o Banco de Dados (Seed)

Execute o seed para criar dados iniciais:

```bash
npm run seed
```

Isso criará:
- **1 Admin**: admin@apoiopet.com / admin123
- **2 Voluntários**: voluntario1@apoiopet.com / voluntario123, voluntario2@apoiopet.com / voluntario123
- **3 Animais**: Rex, Mimi e Thor

## 📚 Documentação da API (Swagger)

Acesse a documentação interativa da API em:

```
http://localhost:3000/api/docs
```

## 🔐 Autenticação

A API utiliza JWT (JSON Web Token) para autenticação. Para acessar endpoints protegidos:

1. Faça login em `/auth/login` com email e senha
2. Copie o `access_token` retornado
3. No Swagger, clique em "Authorize" e cole o token
4. Ou adicione o header: `Authorization: Bearer {seu_token}`

## 📋 Endpoints Principais

### Autenticação
- `POST /auth/login` - Login de usuário
- `POST /auth/register` - Registrar novo usuário

### Usuários (Protegido)
- `GET /users` - Listar todos os usuários
- `GET /users/:id` - Buscar usuário por ID
- `POST /users` - Criar usuário (Admin)
- `PATCH /users/:id` - Atualizar usuário
- `DELETE /users/:id` - Deletar usuário (Admin)

### Animais
- `GET /animals` - Listar todos os animais (Público)
- `GET /animals/available` - Listar animais disponíveis (Público)
- `GET /animals/:id` - Buscar animal por ID (Público)
- `POST /animals` - Cadastrar animal (Protegido)
- `PATCH /animals/:id` - Atualizar animal (Protegido)
- `DELETE /animals/:id` - Deletar animal (Protegido)

### Denúncias (Protegido)
- `GET /denuncias` - Listar todas as denúncias
- `GET /denuncias/:id` - Buscar denúncia por ID
- `POST /denuncias` - Cadastrar denúncia
- `PATCH /denuncias/:id` - Atualizar denúncia
- `DELETE /denuncias/:id` - Deletar denúncia

### Doações
- `GET /doacoes` - Listar todas as doações (Público)
- `GET /doacoes/:id` - Buscar doação por ID (Público)
- `POST /doacoes` - Cadastrar doação (Protegido)
- `PATCH /doacoes/:id` - Atualizar doação (Protegido)
- `DELETE /doacoes/:id` - Deletar doação (Protegido)

## 🎯 Funcionalidades

✅ Autenticação JWT com bcrypt  
✅ CRUD completo para todas as entidades  
✅ Validação de dados com class-validator  
✅ Tratamento global de erros  
✅ Respostas padronizadas  
✅ Documentação Swagger automática  
✅ CORS configurado para frontend  
✅ Seeds para dados iniciais  
✅ Roles de usuário (Admin e Voluntário)  
✅ Endpoints públicos e protegidos  

## 🔒 Roles e Permissões

- **Admin**: Acesso total, pode criar/editar/deletar usuários
- **Voluntário**: Pode gerenciar animais, denúncias e doações

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
npm run start:dev

# Build
npm run build

# Produção
npm run start:prod

# Testes
npm run test

# Seed
npm run seed

# Lint
npm run lint

# Format
npm run format
```

## 📝 Variáveis de Ambiente

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=apoio_pet

JWT_SECRET=sua_chave_secreta_super_segura
JWT_EXPIRATION=7d

FRONTEND_URL=http://localhost:3001
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença UNLICENSED.

---

Desenvolvido com ❤️ para ajudar animais abandonados 🐾
