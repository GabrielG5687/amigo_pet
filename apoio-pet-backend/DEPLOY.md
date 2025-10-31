# 🚀 Deploy - Apoio Pet Backend

## 📋 Checklist Pré-Deploy

- [ ] Configurar variáveis de ambiente de produção
- [ ] Configurar banco de dados PostgreSQL em produção
- [ ] Alterar `synchronize: false` no TypeORM (usar migrations)
- [ ] Configurar CORS para domínio do frontend em produção
- [ ] Gerar JWT_SECRET seguro
- [ ] Configurar logs de produção
- [ ] Configurar monitoramento e alertas

## 🔐 Variáveis de Ambiente - Produção

```env
# Servidor
PORT=3000
NODE_ENV=production

# Banco de Dados
DB_HOST=seu-host-postgres.com
DB_PORT=5432
DB_USERNAME=seu_usuario
DB_PASSWORD=senha_super_segura
DB_DATABASE=apoio_pet_prod

# JWT
JWT_SECRET=chave_secreta_muito_segura_gerada_aleatoriamente
JWT_EXPIRATION=7d

# CORS
FRONTEND_URL=https://seu-frontend.com
```

## 🐳 Deploy com Docker

### 1. Criar Dockerfile

```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --legacy-peer-deps

COPY . .
RUN npm run build

FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production --legacy-peer-deps

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/main"]
```

### 2. Criar docker-compose.yml para Produção

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - '3000:3000'
    environment:
      - NODE_ENV=production
      - DB_HOST=postgres
      - DB_PORT=5432
      - DB_USERNAME=postgres
      - DB_PASSWORD=postgres
      - DB_DATABASE=apoio_pet
      - JWT_SECRET=sua_chave_secreta
      - JWT_EXPIRATION=7d
      - FRONTEND_URL=https://seu-frontend.com
    depends_on:
      - postgres
    restart: unless-stopped

  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: apoio_pet
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

volumes:
  postgres_data:
```

### 3. Build e Deploy

```bash
docker-compose up -d --build
```

## ☁️ Deploy em Cloud Providers

### Heroku

1. Instalar Heroku CLI
2. Criar app:
```bash
heroku create apoio-pet-api
```

3. Adicionar PostgreSQL:
```bash
heroku addons:create heroku-postgresql:mini
```

4. Configurar variáveis:
```bash
heroku config:set JWT_SECRET=sua_chave_secreta
heroku config:set FRONTEND_URL=https://seu-frontend.com
```

5. Deploy:
```bash
git push heroku main
```

6. Executar seed:
```bash
heroku run npm run seed
```

### Railway

1. Conectar repositório GitHub
2. Adicionar PostgreSQL plugin
3. Configurar variáveis de ambiente
4. Deploy automático

### Render

1. Criar Web Service
2. Conectar repositório
3. Adicionar PostgreSQL database
4. Configurar variáveis de ambiente
5. Deploy automático

### AWS (EC2 + RDS)

1. Criar instância EC2
2. Criar banco RDS PostgreSQL
3. Configurar Security Groups
4. Instalar Node.js e PM2
5. Clonar repositório
6. Configurar variáveis de ambiente
7. Build e iniciar com PM2:

```bash
npm install --legacy-peer-deps
npm run build
pm2 start dist/main.js --name apoio-pet-api
pm2 save
pm2 startup
```

## 🔄 Migrations (Produção)

⚠️ **IMPORTANTE**: Em produção, use migrations ao invés de `synchronize: true`

### 1. Desabilitar Synchronize

No `app.module.ts`:
```typescript
synchronize: false, // Mudar de true para false
```

### 2. Gerar Migration

```bash
npm run migration:generate -- src/database/migrations/InitialSchema
```

### 3. Executar Migration

```bash
npm run migration:run
```

### 4. Reverter Migration (se necessário)

```bash
npm run migration:revert
```

## 📊 Monitoramento

### PM2 (Node.js Process Manager)

```bash
# Instalar PM2
npm install -g pm2

# Iniciar aplicação
pm2 start dist/main.js --name apoio-pet-api

# Monitorar
pm2 monit

# Logs
pm2 logs apoio-pet-api

# Restart
pm2 restart apoio-pet-api
```

### Logs

Adicionar logger em produção (Winston, Pino):

```bash
npm install @nestjs/winston winston
```

## 🔒 Segurança

### 1. Helmet (Proteção de Headers)

```bash
npm install helmet
```

```typescript
// main.ts
import helmet from 'helmet';
app.use(helmet());
```

### 2. Rate Limiting

```bash
npm install @nestjs/throttler
```

### 3. HTTPS

Sempre use HTTPS em produção. Configure certificado SSL/TLS.

### 4. Variáveis de Ambiente

Nunca commite o arquivo `.env` com credenciais reais.

## 🧪 CI/CD

### GitHub Actions

Criar `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm ci --legacy-peer-deps
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        run: |
          # Seus comandos de deploy aqui
```

## 📈 Performance

### 1. Caching

Implementar cache com Redis:

```bash
npm install @nestjs/cache-manager cache-manager
```

### 2. Compressão

```bash
npm install compression
```

```typescript
// main.ts
import compression from 'compression';
app.use(compression());
```

### 3. Database Connection Pool

Configurar pool de conexões no TypeORM:

```typescript
extra: {
  max: 20,
  min: 5,
  idleTimeoutMillis: 30000,
}
```

## 🔍 Health Check

Adicionar endpoint de health check:

```typescript
@Get('health')
healthCheck() {
  return { status: 'ok', timestamp: new Date() };
}
```

## 📝 Backup

### Backup Automático do PostgreSQL

```bash
# Backup
pg_dump -U postgres -d apoio_pet > backup.sql

# Restore
psql -U postgres -d apoio_pet < backup.sql
```

Configure backups automáticos diários.

## 🎯 Checklist Final

- [ ] Aplicação rodando em produção
- [ ] Banco de dados configurado e com backup
- [ ] HTTPS configurado
- [ ] Variáveis de ambiente seguras
- [ ] Logs configurados
- [ ] Monitoramento ativo
- [ ] CI/CD configurado
- [ ] Health check funcionando
- [ ] CORS configurado corretamente
- [ ] Rate limiting ativo
- [ ] Documentação atualizada

## 📞 Suporte

Em caso de problemas, verifique:
1. Logs da aplicação
2. Logs do banco de dados
3. Variáveis de ambiente
4. Conectividade de rede
5. Recursos do servidor (CPU, memória, disco)
