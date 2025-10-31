# 🚀 Quick Start - Apoio Pet Backend

## Início Rápido em 3 Passos

### 1️⃣ Instalar Dependências

```bash
npm install --legacy-peer-deps
```

> **Nota**: Use `--legacy-peer-deps` devido a conflitos de versão entre pacotes.

### 2️⃣ Popular o Banco de Dados

```bash
npm run seed
```

Isso criará:
- 1 Admin: `admin@apoiopet.com` / `admin123`
- 2 Voluntários: `voluntario1@apoiopet.com` / `voluntario123`
- 3 Animais de exemplo

> **Nota**: O banco de dados Neon já está configurado no `.env` - não precisa de Docker!

### 3️⃣ Iniciar o Servidor

```bash
npm run start:dev
```

Pronto! 🎉

- **API**: http://localhost:3000
- **Swagger**: http://localhost:3000/api/docs

## 🧪 Testar a API

### 1. Fazer Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@apoiopet.com",
    "senha": "admin123"
  }'
```

### 2. Listar Animais Disponíveis (Público)

```bash
curl http://localhost:3000/animals/available
```

### 3. Criar um Animal (Protegido - precisa do token)

```bash
curl -X POST http://localhost:3000/animals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "nome": "Bolinha",
    "idade": 2,
    "descricao": "Cachorro muito amigável",
    "status": "disponivel"
  }'
```

## 📚 Documentação Completa

Acesse o Swagger para ver todos os endpoints e testar interativamente:

👉 http://localhost:3000/api/docs

## 🛑 Parar o Banco de Dados

```bash
docker-compose down
```

## 🔄 Resetar o Banco de Dados

```bash
docker-compose down -v
docker-compose up -d
npm run seed
```

## 💡 Dicas

- Use o Swagger para testar a API de forma interativa
- O token JWT expira em 7 dias (configurável no .env)
- Endpoints públicos: `/animals`, `/animals/available`, `/doacoes`
- Endpoints protegidos: Precisam do header `Authorization: Bearer {token}`
- Apenas Admin pode criar/deletar usuários

## 🐛 Problemas Comuns

### Erro de conexão com o banco

Verifique se o PostgreSQL está rodando:
```bash
docker ps
```

### Porta 5432 já em uso

Pare o PostgreSQL local ou mude a porta no docker-compose.yml e no .env

### Erro ao executar seed

Certifique-se de que o banco de dados existe e está acessível.
