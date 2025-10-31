# 🧪 Testando a API - Apoio Pet

## 🎯 Formas de Testar

1. **Swagger UI** (Recomendado para iniciantes)
2. **REST Client** (VS Code Extension)
3. **cURL** (Linha de comando)
4. **Postman** (Cliente HTTP)
5. **Insomnia** (Cliente HTTP)

## 📚 1. Swagger UI (Mais Fácil)

### Acessar
```
http://localhost:3000/api/docs
```

### Como Usar

1. **Fazer Login**
   - Expanda `POST /auth/login`
   - Clique em "Try it out"
   - Use: `admin@apoiopet.com` / `admin123`
   - Clique em "Execute"
   - Copie o `access_token` da resposta

2. **Autorizar**
   - Clique no botão "Authorize" (cadeado) no topo
   - Cole o token
   - Clique em "Authorize"

3. **Testar Endpoints**
   - Agora você pode testar qualquer endpoint protegido
   - Clique em "Try it out" e "Execute"

## 🔧 2. REST Client (VS Code)

### Instalar Extensão
```
Nome: REST Client
ID: humao.rest-client
```

### Usar arquivo api-examples.http

1. Abra o arquivo `api-examples.http`
2. Clique em "Send Request" acima de cada requisição
3. Veja a resposta no painel lateral

### Exemplo de Uso

```http
### Login
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "admin@apoiopet.com",
  "senha": "admin123"
}
```

## 💻 3. cURL (Linha de Comando)

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@apoiopet.com",
    "senha": "admin123"
  }'
```

### Listar Animais (Público)
```bash
curl http://localhost:3000/animals
```

### Criar Animal (Protegido)
```bash
TOKEN="seu_token_aqui"

curl -X POST http://localhost:3000/animals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "nome": "Bolinha",
    "idade": 2,
    "descricao": "Cachorro amigável",
    "status": "disponivel"
  }'
```

## 📮 4. Postman

### Importar Collection

1. Abra o Postman
2. Clique em "Import"
3. Cole a URL: `http://localhost:3000/api/docs-json`
4. Ou crie manualmente as requisições

### Configurar Variáveis

```
baseUrl: http://localhost:3000
token: (será preenchido após login)
```

### Exemplo de Requisição

```
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email": "admin@apoiopet.com",
  "senha": "admin123"
}
```

## 🧪 Cenários de Teste

### Cenário 1: Autenticação

#### 1.1 Login com Sucesso
```http
POST /auth/login
{
  "email": "admin@apoiopet.com",
  "senha": "admin123"
}

Esperado: 200 OK + access_token
```

#### 1.2 Login com Senha Incorreta
```http
POST /auth/login
{
  "email": "admin@apoiopet.com",
  "senha": "senha_errada"
}

Esperado: 401 Unauthorized
```

#### 1.3 Registrar Novo Usuário
```http
POST /auth/register
{
  "email": "teste@apoiopet.com",
  "nome": "Usuário Teste",
  "senha": "senha123",
  "role": "voluntario"
}

Esperado: 201 Created
```

### Cenário 2: Animais

#### 2.1 Listar Animais (Público)
```http
GET /animals

Esperado: 200 OK + lista de animais
```

#### 2.2 Listar Animais Disponíveis (Público)
```http
GET /animals/available

Esperado: 200 OK + animais com status "disponivel"
```

#### 2.3 Criar Animal (Protegido)
```http
POST /animals
Authorization: Bearer {token}
{
  "nome": "Rex",
  "idade": 3,
  "descricao": "Cachorro dócil",
  "status": "disponivel"
}

Esperado: 201 Created
```

#### 2.4 Criar Animal sem Token
```http
POST /animals
{
  "nome": "Rex",
  "idade": 3,
  "descricao": "Cachorro dócil"
}

Esperado: 401 Unauthorized
```

#### 2.5 Atualizar Status do Animal
```http
PATCH /animals/{id}
Authorization: Bearer {token}
{
  "status": "adotado"
}

Esperado: 200 OK
```

### Cenário 3: Denúncias

#### 3.1 Criar Denúncia
```http
POST /denuncias
Authorization: Bearer {token}
{
  "descricao": "Animal abandonado",
  "local": "Rua das Flores, 123",
  "data": "2024-10-31",
  "status": "pendente"
}

Esperado: 201 Created
```

#### 3.2 Listar Denúncias
```http
GET /denuncias
Authorization: Bearer {token}

Esperado: 200 OK + lista de denúncias
```

#### 3.3 Atualizar Status da Denúncia
```http
PATCH /denuncias/{id}
Authorization: Bearer {token}
{
  "status": "em_analise"
}

Esperado: 200 OK
```

### Cenário 4: Doações

#### 4.1 Criar Doação em Dinheiro
```http
POST /doacoes
Authorization: Bearer {token}
{
  "nomeDoador": "Maria Santos",
  "valor": 100.50,
  "data": "2024-10-31",
  "observacao": "Doação mensal"
}

Esperado: 201 Created
```

#### 4.2 Criar Doação de Item
```http
POST /doacoes
Authorization: Bearer {token}
{
  "nomeDoador": "João Silva",
  "itemDoado": "Ração 15kg",
  "data": "2024-10-31"
}

Esperado: 201 Created
```

#### 4.3 Listar Doações (Público)
```http
GET /doacoes

Esperado: 200 OK + lista de doações
```

### Cenário 5: Usuários

#### 5.1 Listar Usuários (Protegido)
```http
GET /users
Authorization: Bearer {token}

Esperado: 200 OK + lista de usuários
```

#### 5.2 Criar Usuário (Admin)
```http
POST /users
Authorization: Bearer {token_admin}
{
  "email": "novo@apoiopet.com",
  "nome": "Novo Usuário",
  "senha": "senha123",
  "role": "voluntario"
}

Esperado: 201 Created (se admin) ou 403 Forbidden (se voluntário)
```

## ✅ Checklist de Testes

### Autenticação
- [ ] Login com credenciais válidas
- [ ] Login com credenciais inválidas
- [ ] Registro de novo usuário
- [ ] Acesso a endpoint protegido sem token
- [ ] Acesso a endpoint protegido com token válido
- [ ] Acesso a endpoint protegido com token inválido

### Animais
- [ ] Listar todos os animais (público)
- [ ] Listar animais disponíveis (público)
- [ ] Buscar animal por ID (público)
- [ ] Criar animal (protegido)
- [ ] Atualizar animal (protegido)
- [ ] Deletar animal (protegido)

### Denúncias
- [ ] Criar denúncia (protegido)
- [ ] Listar denúncias (protegido)
- [ ] Buscar denúncia por ID (protegido)
- [ ] Atualizar denúncia (protegido)
- [ ] Deletar denúncia (protegido)

### Doações
- [ ] Criar doação (protegido)
- [ ] Listar doações (público)
- [ ] Buscar doação por ID (público)
- [ ] Atualizar doação (protegido)
- [ ] Deletar doação (protegido)

### Usuários
- [ ] Listar usuários (protegido)
- [ ] Buscar usuário por ID (protegido)
- [ ] Criar usuário (admin)
- [ ] Atualizar usuário (protegido)
- [ ] Deletar usuário (admin)

## 🐛 Testes de Validação

### Dados Inválidos

#### Email Inválido
```http
POST /auth/register
{
  "email": "email_invalido",
  "nome": "Teste",
  "senha": "senha123"
}

Esperado: 400 Bad Request + mensagem de erro
```

#### Senha Curta
```http
POST /auth/register
{
  "email": "teste@email.com",
  "nome": "Teste",
  "senha": "123"
}

Esperado: 400 Bad Request + "Senha deve ter no mínimo 6 caracteres"
```

#### Idade Negativa
```http
POST /animals
Authorization: Bearer {token}
{
  "nome": "Rex",
  "idade": -1,
  "descricao": "Teste"
}

Esperado: 400 Bad Request + "Idade não pode ser negativa"
```

#### Campo Obrigatório Faltando
```http
POST /animals
Authorization: Bearer {token}
{
  "nome": "Rex"
}

Esperado: 400 Bad Request + mensagens de campos obrigatórios
```

## 📊 Respostas Esperadas

### Sucesso (2xx)

#### 200 OK
```json
{
  "data": { ... },
  "statusCode": 200,
  "message": "Sucesso"
}
```

#### 201 Created
```json
{
  "data": { ... },
  "statusCode": 201,
  "message": "Sucesso"
}
```

### Erro (4xx/5xx)

#### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": ["Campo é obrigatório"],
  "errors": null,
  "timestamp": "2024-10-31T12:00:00.000Z"
}
```

#### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Credenciais inválidas",
  "timestamp": "2024-10-31T12:00:00.000Z"
}
```

#### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Recurso não encontrado",
  "timestamp": "2024-10-31T12:00:00.000Z"
}
```

## 🎯 Dicas de Teste

1. **Sempre teste primeiro os endpoints públicos**
2. **Faça login antes de testar endpoints protegidos**
3. **Guarde o token JWT para reutilizar**
4. **Teste casos de sucesso E de erro**
5. **Verifique as validações de dados**
6. **Use o Swagger para explorar a API**
7. **Consulte os logs do servidor em caso de erro**

## 🔍 Debug

### Ver Logs do Servidor
```bash
# Se rodando com npm run start:dev
# Os logs aparecem no terminal

# Se rodando com Docker
docker-compose logs -f app
```

### Verificar Banco de Dados
```bash
# Conectar ao PostgreSQL
docker exec -it apoio-pet-postgres psql -U postgres -d apoio_pet

# Listar tabelas
\dt

# Ver usuários
SELECT * FROM users;

# Ver animais
SELECT * FROM animals;
```

## 📝 Relatório de Testes

Após testar, documente:
- ✅ Endpoints testados
- ✅ Casos de sucesso
- ✅ Casos de erro
- ❌ Bugs encontrados
- 💡 Melhorias sugeridas

---

Bons testes! 🧪🐾
