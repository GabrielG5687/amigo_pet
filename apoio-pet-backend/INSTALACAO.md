# 📦 Guia de Instalação - Apoio Pet Backend

## ✅ Pré-requisitos

- **Node.js** 18+ ou 20+ instalado
- **npm** 9+ instalado
- Conexão com internet (para acessar o banco Neon)

## 🚀 Instalação Passo a Passo

### 1️⃣ Clonar ou Baixar o Projeto

Se você já tem o projeto, pule para o passo 2.

```bash
cd apoio-pet-backend
```

### 2️⃣ Instalar Dependências

⚠️ **IMPORTANTE**: Sempre use `--legacy-peer-deps`

```bash
npm install --legacy-peer-deps
```

ou

```bash
npm i --legacy-peer-deps
```

### Por que `--legacy-peer-deps`?

Há um conflito de versão entre `@nestjs/config@3.3.0` (que suporta NestJS 8, 9, 10) e `@nestjs/common@11.x` (versão 11). O flag `--legacy-peer-deps` ignora esse conflito e instala as dependências corretamente.

### 3️⃣ Verificar Arquivo .env

O arquivo `.env` já está configurado com o banco Neon:

```env
DB_HOST=ep-round-frost-ahdiyq87-pooler.c-3.us-east-1.aws.neon.tech
DB_PORT=5432
DB_USERNAME=neondb_owner
DB_PASSWORD=npg_WDrglJIz9Ns7
DB_DATABASE=neondb
```

✅ Não precisa alterar nada!

### 4️⃣ Popular o Banco de Dados

```bash
npm run seed
```

Isso criará:
- ✅ 1 Admin: `admin@apoiopet.com` / `admin123`
- ✅ 2 Voluntários
- ✅ 3 Animais de exemplo

### 5️⃣ Iniciar o Servidor

```bash
npm run start:dev
```

Aguarde até ver:

```
🚀 Servidor rodando em: http://localhost:3000
📚 Documentação Swagger: http://localhost:3000/api/docs
```

### 6️⃣ Testar a API

Abra o navegador em:

```
http://localhost:3000/api/docs
```

Você verá a documentação Swagger interativa! 🎉

## 🔧 Comandos Disponíveis

```bash
# Instalar dependências
npm install --legacy-peer-deps

# Desenvolvimento (com hot-reload)
npm run start:dev

# Build para produção
npm run build

# Iniciar produção
npm run start:prod

# Popular banco de dados
npm run seed

# Rodar testes
npm run test

# Lint
npm run lint

# Format
npm run format
```

## ⚠️ Problemas Comuns

### Erro: "ERESOLVE could not resolve"

**Solução**: Sempre use `--legacy-peer-deps`

```bash
npm install --legacy-peer-deps
```

### Erro: "Cannot find module 'typeorm'"

**Solução**: Instale as dependências

```bash
npm install --legacy-peer-deps
```

### Erro: "Connection refused" ou "ECONNREFUSED"

**Possíveis causas**:
1. Sem conexão com internet
2. Credenciais do Neon incorretas no `.env`
3. Firewall bloqueando conexão

**Solução**: Verifique sua conexão e as credenciais no `.env`

### Erro: "Port 3000 already in use"

**Solução**: Mude a porta no `.env`

```env
PORT=3001
```

### Erro ao executar seed: "relation already exists"

**Solução**: As tabelas já existem. Isso é normal se você já executou o seed antes.

Para limpar e recriar:
1. Acesse o Neon Dashboard
2. Delete as tabelas manualmente
3. Execute o seed novamente

## 📝 Instalando Pacotes Adicionais

Se precisar instalar novos pacotes, sempre use `--legacy-peer-deps`:

```bash
# Exemplo: instalar um novo pacote
npm install nome-do-pacote --legacy-peer-deps

# Exemplo: instalar pacote de desenvolvimento
npm install --save-dev nome-do-pacote --legacy-peer-deps
```

## 🔄 Atualizando Dependências

Para atualizar as dependências:

```bash
# Verificar pacotes desatualizados
npm outdated

# Atualizar pacotes
npm update --legacy-peer-deps
```

## 🐛 Debug

### Ver logs detalhados

No `app.module.ts`, mude:

```typescript
logging: true, // era false
```

Isso mostrará todas as queries SQL no console.

### Verificar conexão com banco

```bash
npm run start:dev
```

Se conectar com sucesso, você verá:
```
🚀 Servidor rodando em: http://localhost:3000
```

## 📊 Estrutura de Pastas Após Instalação

```
apoio-pet-backend/
├── node_modules/          ✅ Instalado
├── dist/                  (criado após build)
├── src/                   ✅ Código fonte
├── .env                   ✅ Configurado
├── package.json           ✅ Dependências
└── ...
```

## ✅ Checklist de Instalação

- [ ] Node.js 18+ instalado
- [ ] Projeto baixado/clonado
- [ ] `npm install --legacy-peer-deps` executado
- [ ] Arquivo `.env` verificado
- [ ] `npm run seed` executado
- [ ] `npm run start:dev` executado
- [ ] Swagger acessível em http://localhost:3000/api/docs

## 🎯 Próximos Passos

Após a instalação:

1. **Testar a API**: Acesse http://localhost:3000/api/docs
2. **Fazer Login**: Use `admin@apoiopet.com` / `admin123`
3. **Explorar Endpoints**: Teste criar animais, denúncias, etc
4. **Ler Documentação**: Consulte [README.md](README.md)

## 💡 Dicas

1. **Sempre use `--legacy-peer-deps`** ao instalar pacotes
2. **Não precisa de Docker** - o banco Neon já está configurado
3. **Use o Swagger** para testar a API facilmente
4. **Consulte [NEON_DATABASE.md](NEON_DATABASE.md)** para detalhes do banco

## 📞 Suporte

Se tiver problemas:

1. Verifique se seguiu todos os passos
2. Consulte a seção "Problemas Comuns" acima
3. Verifique os logs do servidor
4. Leia [TESTING.md](TESTING.md) para exemplos de uso

---

✅ Instalação completa! Agora você pode usar o backend Apoio Pet! 🐾
