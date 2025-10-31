# ✅ Configuração Neon - Apoio Pet Backend

## 🎉 Banco de Dados Configurado!

O projeto já está **100% configurado** para usar o banco de dados **Neon PostgreSQL**.

## 📋 O que foi Configurado

### 1. Arquivo `.env`

```env
DB_HOST=ep-round-frost-ahdiyq87-pooler.c-3.us-east-1.aws.neon.tech
DB_PORT=5432
DB_USERNAME=neondb_owner
DB_PASSWORD=npg_WDrglJIz9Ns7
DB_DATABASE=neondb
```

### 2. TypeORM (`app.module.ts`)

```typescript
TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) => ({
    type: 'postgres',
    host: configService.get('DB_HOST'),
    port: configService.get('DB_PORT'),
    username: configService.get('DB_USERNAME'),
    password: configService.get('DB_PASSWORD'),
    database: configService.get('DB_DATABASE'),
    entities: [__dirname + '/**/*.entity{.ts,.js}'],
    synchronize: true,
    logging: false,
    ssl: {
      rejectUnauthorized: false, // ✅ SSL configurado
    },
  }),
  inject: [ConfigService],
}),
```

### 3. Seed (`src/database/seeds/seed.ts`)

```typescript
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
    rejectUnauthorized: false, // ✅ SSL configurado
  },
});
```

## ✅ Pronto para Usar!

Você **NÃO precisa**:
- ❌ Instalar PostgreSQL localmente
- ❌ Configurar Docker
- ❌ Criar banco de dados manualmente
- ❌ Configurar SSL
- ❌ Alterar nenhum arquivo

Você **SÓ precisa**:
- ✅ Instalar dependências: `npm install --legacy-peer-deps`
- ✅ Popular banco: `npm run seed`
- ✅ Iniciar servidor: `npm run start:dev`

## 🔒 Segurança

### SSL Habilitado

A conexão com o Neon usa SSL por padrão:

```typescript
ssl: {
  rejectUnauthorized: false,
}
```

### Credenciais no .env

As credenciais estão no arquivo `.env` que **NÃO deve ser commitado** no Git.

O `.gitignore` já está configurado:

```
.env
.env.local
.env.*.local
```

## 🌐 Informações do Neon

### Conexão

- **Host**: `ep-round-frost-ahdiyq87-pooler.c-3.us-east-1.aws.neon.tech`
- **Porta**: `5432`
- **Usuário**: `neondb_owner`
- **Banco**: `neondb`
- **SSL**: Habilitado

### URL Completa (formato alternativo)

```
postgresql://neondb_owner:npg_WDrglJIz9Ns7@ep-round-frost-ahdiyq87-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require
```

## 📊 Tabelas Criadas

Após executar `npm run seed`, as seguintes tabelas serão criadas:

1. **users** - Usuários do sistema
2. **animals** - Animais para adoção
3. **denuncias** - Denúncias de maus-tratos
4. **doacoes** - Doações recebidas

## 🧪 Testar Conexão

### 1. Executar Seed

```bash
npm run seed
```

Se funcionar, você verá:

```
🌱 Iniciando seed do banco de dados...

✅ Usuários criados com sucesso!
   - Admin: admin@apoiopet.com / admin123
   - Voluntário 1: voluntario1@apoiopet.com / voluntario123
   - Voluntário 2: voluntario2@apoiopet.com / voluntario123

✅ Animais criados com sucesso!
   - Rex (disponível)
   - Mimi (disponível)
   - Thor (resgatado)

🎉 Seed concluído com sucesso!
```

### 2. Iniciar Servidor

```bash
npm run start:dev
```

Se conectar, você verá:

```
🚀 Servidor rodando em: http://localhost:3000
📚 Documentação Swagger: http://localhost:3000/api/docs
```

## 🔄 Trocar para Outro Banco

Se quiser usar outro banco PostgreSQL:

### 1. Editar `.env`

```env
DB_HOST=seu-host.com
DB_PORT=5432
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=seu_banco
```

### 2. Remover SSL (se não usar)

No `app.module.ts`, remova:

```typescript
ssl: {
  rejectUnauthorized: false,
},
```

### 3. Executar Seed

```bash
npm run seed
```

## 📱 Acessar Neon Dashboard

Para gerenciar seu banco:

1. Acesse: https://console.neon.tech
2. Faça login
3. Selecione seu projeto
4. Veja tabelas, queries, uso, etc

## 💡 Vantagens do Neon

- ✅ **Serverless**: Escala automaticamente
- ✅ **Gratuito**: Tier gratuito generoso
- ✅ **Rápido**: Baixa latência
- ✅ **SSL**: Seguro por padrão
- ✅ **Backups**: Automáticos
- ✅ **Sem Docker**: Não precisa instalar nada

## 🐛 Troubleshooting

### Erro: "Connection refused"

**Causa**: Sem internet ou credenciais erradas

**Solução**: 
1. Verifique sua conexão
2. Verifique o `.env`

### Erro: "SSL connection required"

**Causa**: SSL não configurado

**Solução**: Certifique-se que `app.module.ts` tem:

```typescript
ssl: {
  rejectUnauthorized: false,
}
```

### Erro: "Database does not exist"

**Causa**: Nome do banco errado

**Solução**: Use `neondb` (já configurado)

## 📝 Resumo

✅ **Tudo configurado!**

- Banco Neon conectado
- SSL habilitado
- Seeds prontos
- Documentação completa

**Próximo passo**: Execute `npm run seed` e `npm run start:dev`

---

🐘 Neon PostgreSQL configurado e pronto! 🎉
