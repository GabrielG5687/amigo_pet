# 🐘 Conexão com Neon PostgreSQL

## ✅ Banco de Dados Configurado

O projeto já está configurado para usar o **Neon PostgreSQL** (banco de dados serverless na nuvem).

## 🔧 Configuração Atual

O arquivo `.env` já está configurado com as credenciais do Neon:

```env
DB_HOST=ep-round-frost-ahdiyq87-pooler.c-3.us-east-1.aws.neon.tech
DB_PORT=5432
DB_USERNAME=neondb_owner
DB_PASSWORD=npg_WDrglJIz9Ns7
DB_DATABASE=neondb
```

## 🚀 Como Usar

### 1. Instalar Dependências

```bash
npm install --legacy-peer-deps
```

> **Importante**: Use `--legacy-peer-deps` para evitar conflitos de versão.

### 2. Popular o Banco de Dados

```bash
npm run seed
```

Isso criará:
- 1 Admin: `admin@apoiopet.com` / `admin123`
- 2 Voluntários
- 3 Animais de exemplo

### 3. Iniciar o Servidor

```bash
npm run start:dev
```

## ✅ Vantagens do Neon

- ✅ **Sem Docker**: Não precisa instalar PostgreSQL localmente
- ✅ **Serverless**: Escala automaticamente
- ✅ **Gratuito**: Tier gratuito generoso
- ✅ **SSL**: Conexão segura por padrão
- ✅ **Rápido**: Baixa latência
- ✅ **Backups**: Backups automáticos

## 🔒 Segurança

### Configuração SSL

O projeto já está configurado com SSL:

```typescript
// app.module.ts
ssl: {
  rejectUnauthorized: false,
}
```

### Proteger Credenciais

⚠️ **IMPORTANTE**: 
- Nunca commite o arquivo `.env` com credenciais reais
- Use `.env.example` como template
- Em produção, use variáveis de ambiente do servidor

## 🔄 Trocar para Outro Banco

Se quiser usar outro banco PostgreSQL, edite o `.env`:

### Banco Local (Docker)

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=apoio_pet
```

E inicie o Docker:
```bash
docker-compose up -d
```

### Outro Serviço Cloud

```env
DB_HOST=seu-host.cloud.com
DB_PORT=5432
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=seu_database
```

## 🧪 Testar Conexão

### Verificar se está conectando

```bash
npm run start:dev
```

Se aparecer:
```
🚀 Servidor rodando em: http://localhost:3000
```

A conexão está funcionando! ✅

### Verificar Tabelas

Acesse o Neon Dashboard:
1. Vá para https://console.neon.tech
2. Faça login
3. Selecione seu projeto
4. Vá em "Tables"
5. Você verá: `users`, `animals`, `denuncias`, `doacoes`

## 🐛 Troubleshooting

### Erro: "Connection refused"

Verifique:
1. Credenciais no `.env` estão corretas
2. Você tem acesso à internet
3. O Neon não está em manutenção

### Erro: "SSL connection required"

Certifique-se que o `app.module.ts` tem:
```typescript
ssl: {
  rejectUnauthorized: false,
}
```

### Erro: "Database does not exist"

O banco `neondb` já existe no Neon. Se mudou o nome, crie o banco no dashboard do Neon.

## 📊 Monitoramento

### Neon Dashboard

Acesse https://console.neon.tech para:
- Ver uso de recursos
- Monitorar queries
- Gerenciar backups
- Ver logs

### Logs da Aplicação

```bash
npm run start:dev
```

Os logs mostrarão todas as queries SQL (se `logging: true` no `app.module.ts`).

## 💡 Dicas

1. **Desenvolvimento**: Use Neon (já configurado)
2. **Produção**: Use Neon ou outro serviço cloud
3. **Testes Locais**: Use Docker se preferir

## 🔗 Links Úteis

- [Neon Dashboard](https://console.neon.tech)
- [Neon Docs](https://neon.tech/docs)
- [TypeORM Docs](https://typeorm.io)

---

✅ Banco de dados Neon configurado e pronto para uso! 🐘
