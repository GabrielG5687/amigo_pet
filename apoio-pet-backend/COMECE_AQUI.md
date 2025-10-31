# 🚀 COMECE AQUI - Apoio Pet Backend

## ⚡ Início Rápido (3 Comandos)

```bash
# 1. Instalar dependências (SEMPRE use --legacy-peer-deps)
npm install --legacy-peer-deps

# 2. Popular banco de dados
npm run seed

# 3. Iniciar servidor
npm run start:dev
```

## 🎯 Acessar

- **API**: http://localhost:3000
- **Swagger**: http://localhost:3000/api/docs

## 🔐 Credenciais

```
Admin:
  Email: admin@apoiopet.com
  Senha: admin123

Voluntário:
  Email: voluntario1@apoiopet.com
  Senha: voluntario123
```

## ✅ O que Você Tem

✅ **Backend NestJS completo**
- 5 módulos (Auth, Users, Animals, Denuncias, Doacoes)
- 30+ endpoints REST
- Autenticação JWT
- Validação completa
- Documentação Swagger

✅ **Banco de Dados Neon**
- PostgreSQL na nuvem
- Já configurado no `.env`
- Não precisa de Docker!

✅ **Documentação Completa**
- 10+ arquivos de documentação
- Guias de uso
- Exemplos de requisições

## 📚 Documentação

| Arquivo | Para que serve |
|---------|----------------|
| [INSTALACAO.md](INSTALACAO.md) | 📦 Guia completo de instalação |
| [QUICK_START.md](QUICK_START.md) | ⚡ Início rápido |
| [README.md](README.md) | 📖 Documentação principal |
| [NEON_DATABASE.md](NEON_DATABASE.md) | 🐘 Sobre o banco Neon |
| [API_STRUCTURE.md](API_STRUCTURE.md) | 🔌 Estrutura da API |
| [TESTING.md](TESTING.md) | 🧪 Como testar |
| [api-examples.http](api-examples.http) | 📮 Exemplos de requisições |

## ⚠️ IMPORTANTE

### Sempre use `--legacy-peer-deps`

```bash
# ✅ CORRETO
npm install --legacy-peer-deps
npm i --legacy-peer-deps

# ❌ ERRADO (vai dar erro)
npm install
npm i
```

### Por quê?

Há um conflito de versão entre pacotes. O flag `--legacy-peer-deps` resolve isso.

## 🧪 Testar a API

### 1. Swagger UI (Mais Fácil)

1. Acesse: http://localhost:3000/api/docs
2. Clique em `POST /auth/login`
3. Clique em "Try it out"
4. Use: `admin@apoiopet.com` / `admin123`
5. Clique em "Execute"
6. Copie o `access_token`
7. Clique no botão "Authorize" (cadeado)
8. Cole o token
9. Agora pode testar todos os endpoints!

### 2. REST Client (VS Code)

1. Instale a extensão "REST Client"
2. Abra o arquivo `api-examples.http`
3. Clique em "Send Request" acima de cada requisição

## 📋 Endpoints Principais

### Públicos (sem autenticação)
- `POST /auth/login` - Login
- `POST /auth/register` - Registro
- `GET /animals` - Listar animais
- `GET /animals/available` - Animais disponíveis
- `GET /doacoes` - Listar doações

### Protegidos (precisa de token JWT)
- `GET /users` - Listar usuários
- `POST /animals` - Criar animal
- `POST /denuncias` - Criar denúncia
- `POST /doacoes` - Criar doação
- E todos os endpoints de edição/exclusão

## 🔧 Comandos Úteis

```bash
# Desenvolvimento
npm run start:dev

# Build
npm run build

# Produção
npm run start:prod

# Seed
npm run seed

# Testes
npm run test

# Lint
npm run lint
```

## 🐛 Problemas?

### Erro ao instalar
```bash
npm install --legacy-peer-deps
```

### Erro de conexão
Verifique sua internet e o arquivo `.env`

### Porta 3000 em uso
Mude no `.env`:
```env
PORT=3001
```

### Mais ajuda
Consulte [INSTALACAO.md](INSTALACAO.md) - seção "Problemas Comuns"

## 🎯 Próximos Passos

1. ✅ Instalar dependências
2. ✅ Executar seed
3. ✅ Iniciar servidor
4. 🎯 Testar no Swagger
5. 🎯 Explorar a API
6. 🎯 Ler a documentação

## 💡 Dicas

- Use o Swagger para testar facilmente
- Não precisa de Docker (Neon já configurado)
- Sempre use `--legacy-peer-deps`
- Consulte `api-examples.http` para exemplos
- Leia [INDEX.md](INDEX.md) para navegar na documentação

## 🎉 Pronto!

Seu backend está pronto para uso! 

Acesse: http://localhost:3000/api/docs

---

**Dúvidas?** Consulte [INSTALACAO.md](INSTALACAO.md) ou [README.md](README.md)

🐾 Apoio Pet - Ajudando animais abandonados
