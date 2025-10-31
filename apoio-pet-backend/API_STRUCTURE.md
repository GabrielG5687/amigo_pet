# 📋 Estrutura da API - Apoio Pet

## 🔐 Autenticação

A API utiliza **JWT (JSON Web Token)** para autenticação.

### Como Autenticar

1. Faça login em `/auth/login` com email e senha
2. Receba o `access_token` na resposta
3. Use o token no header: `Authorization: Bearer {token}`

### Roles de Usuário

- **admin**: Acesso total, pode criar/deletar usuários
- **voluntario**: Pode gerenciar animais, denúncias e doações

## 📊 Entidades

### User (Usuário)
```typescript
{
  id: string (UUID)
  email: string (único)
  nome: string
  senha: string (hash bcrypt)
  role: 'admin' | 'voluntario'
  telefone?: string
  createdAt: Date
  updatedAt: Date
}
```

### Animal
```typescript
{
  id: string (UUID)
  nome: string
  idade: number
  descricao: string
  imagem?: string (URL)
  status: 'disponivel' | 'adotado' | 'resgatado'
  createdAt: Date
  updatedAt: Date
}
```

### Denuncia (Denúncia)
```typescript
{
  id: string (UUID)
  descricao: string
  local: string
  data: Date
  status: 'pendente' | 'em_analise' | 'resolvida' | 'arquivada'
  createdAt: Date
  updatedAt: Date
}
```

### Doacao (Doação)
```typescript
{
  id: string (UUID)
  nomeDoador: string
  valor?: number (decimal)
  itemDoado?: string
  data: Date
  observacao?: string
  createdAt: Date
  updatedAt: Date
}
```

## 🛣️ Rotas

### 🔓 Públicas (Sem Autenticação)

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/auth/login` | Login de usuário |
| POST | `/auth/register` | Registrar novo usuário |
| GET | `/animals` | Listar todos os animais |
| GET | `/animals/available` | Listar animais disponíveis |
| GET | `/animals/:id` | Buscar animal por ID |
| GET | `/doacoes` | Listar todas as doações |
| GET | `/doacoes/:id` | Buscar doação por ID |

### 🔒 Protegidas (Requer Autenticação)

#### Usuários
| Método | Rota | Descrição | Role |
|--------|------|-----------|------|
| GET | `/users` | Listar usuários | Qualquer |
| GET | `/users/:id` | Buscar usuário | Qualquer |
| POST | `/users` | Criar usuário | Admin |
| PATCH | `/users/:id` | Atualizar usuário | Qualquer |
| DELETE | `/users/:id` | Deletar usuário | Admin |

#### Animais
| Método | Rota | Descrição | Role |
|--------|------|-----------|------|
| POST | `/animals` | Criar animal | Qualquer |
| PATCH | `/animals/:id` | Atualizar animal | Qualquer |
| DELETE | `/animals/:id` | Deletar animal | Qualquer |

#### Denúncias
| Método | Rota | Descrição | Role |
|--------|------|-----------|------|
| GET | `/denuncias` | Listar denúncias | Qualquer |
| GET | `/denuncias/:id` | Buscar denúncia | Qualquer |
| POST | `/denuncias` | Criar denúncia | Qualquer |
| PATCH | `/denuncias/:id` | Atualizar denúncia | Qualquer |
| DELETE | `/denuncias/:id` | Deletar denúncia | Qualquer |

#### Doações
| Método | Rota | Descrição | Role |
|--------|------|-----------|------|
| POST | `/doacoes` | Criar doação | Qualquer |
| PATCH | `/doacoes/:id` | Atualizar doação | Qualquer |
| DELETE | `/doacoes/:id` | Deletar doação | Qualquer |

## 📝 Validações

### CreateUserDto
- `email`: Email válido, obrigatório, único
- `nome`: String, obrigatório
- `senha`: String, mínimo 6 caracteres, obrigatório
- `role`: Enum (admin, voluntario), opcional (padrão: voluntario)
- `telefone`: String, opcional

### CreateAnimalDto
- `nome`: String, obrigatório
- `idade`: Número inteiro, >= 0, obrigatório
- `descricao`: String, obrigatório
- `imagem`: String (URL), opcional
- `status`: Enum (disponivel, adotado, resgatado), opcional (padrão: disponivel)

### CreateDenunciaDto
- `descricao`: String, obrigatório
- `local`: String, obrigatório
- `data`: Data (ISO 8601), obrigatório
- `status`: Enum (pendente, em_analise, resolvida, arquivada), opcional (padrão: pendente)

### CreateDoacaoDto
- `nomeDoador`: String, obrigatório
- `valor`: Número decimal, >= 0, opcional
- `itemDoado`: String, opcional
- `data`: Data (ISO 8601), obrigatório
- `observacao`: String, opcional

## 🔄 Respostas Padrão

### Sucesso (200/201)
```json
{
  "data": { ... },
  "statusCode": 200,
  "message": "Sucesso"
}
```

### Erro (4xx/5xx)
```json
{
  "statusCode": 400,
  "message": "Mensagem de erro",
  "errors": { ... },
  "timestamp": "2024-10-31T12:00:00.000Z"
}
```

## 🎯 Exemplos de Uso

### Login
```bash
POST /auth/login
{
  "email": "admin@apoiopet.com",
  "senha": "admin123"
}

# Resposta
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "admin@apoiopet.com",
    "nome": "Administrador",
    "role": "admin"
  }
}
```

### Criar Animal (Protegido)
```bash
POST /animals
Authorization: Bearer {token}
{
  "nome": "Rex",
  "idade": 3,
  "descricao": "Cachorro dócil",
  "status": "disponivel"
}
```

### Listar Animais Disponíveis (Público)
```bash
GET /animals/available

# Resposta
{
  "data": [
    {
      "id": "uuid",
      "nome": "Rex",
      "idade": 3,
      "descricao": "Cachorro dócil",
      "status": "disponivel",
      "createdAt": "2024-10-31T12:00:00.000Z"
    }
  ],
  "statusCode": 200,
  "message": "Sucesso"
}
```

## 🔍 Filtros e Ordenação

Atualmente a API não possui filtros avançados, mas você pode implementar:

- Paginação
- Ordenação por campos
- Filtros por status
- Busca por texto

## 🚀 Próximas Melhorias

- [ ] Paginação nas listagens
- [ ] Upload de imagens para animais
- [ ] Notificações por email
- [ ] Histórico de adoções
- [ ] Dashboard com estatísticas
- [ ] Filtros avançados
- [ ] Exportação de relatórios
