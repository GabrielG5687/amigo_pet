# 🐾 Apoio Pet - Plataforma Completa

## ✅ Projeto Full Stack Completo e Pronto para Uso

Plataforma completa para ações sociais de amparo a animais abandonados.

## 📂 Estrutura

```
.
├── apoio-pet-backend/     # Backend NestJS completo
│   ├── src/               # Código fonte
│   └── docs/              # Documentação
│
└── apoio-pet-frontend/    # Frontend React completo
    ├── src/               # Código fonte
    └── docs/              # Documentação
```

## 🚀 Início Rápido

### Backend (NestJS)

```bash
cd apoio-pet-backend
npm install --legacy-peer-deps
npm run seed
npm run start:dev
```

✅ Backend rodando em: **http://localhost:3000**

### Frontend (React)

Em outro terminal:

```bash
cd apoio-pet-frontend
npm install
npm run dev
```

✅ Frontend rodando em: **http://localhost:5173**

### Acessar

- **Frontend**: http://localhost:5173
- **API**: http://localhost:3000
- **Swagger**: http://localhost:3000/api/docs

## 📚 Documentação

### Backend (apoio-pet-backend/)

| Documento | Descrição |
|-----------|-----------|
| [COMECE_AQUI.md](apoio-pet-backend/COMECE_AQUI.md) | ⚡ Início rápido backend |
| [README.md](apoio-pet-backend/README.md) | Documentação completa |
| [API_STRUCTURE.md](apoio-pet-backend/API_STRUCTURE.md) | Estrutura da API |
| [INDEX.md](apoio-pet-backend/INDEX.md) | Índice completo |

### Frontend (apoio-pet-frontend/)

| Documento | Descrição |
|-----------|-----------|
| [QUICK_START.md](apoio-pet-frontend/QUICK_START.md) | ⚡ Início rápido frontend |
| [README.md](apoio-pet-frontend/README.md) | Documentação completa |
| [INSTRUCOES.md](apoio-pet-frontend/INSTRUCOES.md) | Guia detalhado de uso |
| [API_INTEGRATION.md](apoio-pet-frontend/API_INTEGRATION.md) | Integração com API |
| [PROJECT_STRUCTURE.md](apoio-pet-frontend/PROJECT_STRUCTURE.md) | Estrutura do projeto |

## 🎯 O que foi Implementado

### Backend (NestJS)
✅ **5 Módulos Completos**
- Auth (Autenticação JWT)
- Users (Usuários)
- Animals (Animais)
- Denuncias (Denúncias)
- Doacoes (Doações)

✅ **Recursos**
- Autenticação JWT
- CRUD completo
- Validação de dados
- Documentação Swagger
- Seeds para dados iniciais
- PostgreSQL (Neon)

### Frontend (React)
✅ **Páginas Públicas**
- Home com missão e animais
- Adoção (lista de animais)
- Denunciar (formulário público)
- Doar (doações e estatísticas)
- Sobre (informações do projeto)

✅ **Dashboard Administrativo**
- Gerenciar Animais (CRUD)
- Gerenciar Denúncias
- Visualizar Doações
- Gerenciar Usuários (admin)

✅ **Recursos**
- Autenticação JWT
- Rotas protegidas
- Design responsivo
- TailwindCSS
- Validação de formulários
- Integração completa com API

## 🔐 Credenciais Padrão

```
Admin:
  Email: admin@apoiopet.com
  Senha: admin123

Voluntário:
  Email: voluntario1@apoiopet.com
  Senha: voluntario123
```

## 🧪 Testar a Aplicação

### Frontend
```
http://localhost:5173
```

### API (Swagger)
```
http://localhost:3000/api/docs
```

### Exemplos HTTP
Use o arquivo `apoio-pet-backend/api-examples.http` com a extensão REST Client do VS Code.

## 📦 Stack Tecnológica

### Backend
- **NestJS** - Framework Node.js
- **TypeScript** - Linguagem
- **PostgreSQL** - Banco de dados (Neon)
- **TypeORM** - ORM
- **JWT** - Autenticação
- **Swagger** - Documentação

### Frontend
- **React 18** - Biblioteca UI
- **TypeScript** - Linguagem
- **Vite** - Build tool
- **TailwindCSS** - Estilização
- **React Router** - Navegação
- **Axios** - HTTP client
- **Zustand** - Estado global
- **React Hook Form** - Formulários

## 🎉 Status

**🟢 PROJETO COMPLETO E PRONTO PARA USO**

✅ Backend NestJS funcional
✅ Frontend React moderno
✅ Integração completa
✅ Autenticação JWT
✅ Design responsivo
✅ Documentação completa
✅ Seeds para dados iniciais
✅ Swagger automático

## 📁 Arquivos Importantes

### Documentação Geral
- **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** - ⚡ Comece aqui! 3 passos
- **[PROJETO_COMPLETO.md](PROJETO_COMPLETO.md)** - Visão geral completa
- **[CHECKLIST.md](CHECKLIST.md)** - Verificação de funcionalidades

### Backend
- **[apoio-pet-backend/COMECE_AQUI.md](apoio-pet-backend/COMECE_AQUI.md)** - Início rápido backend
- **[apoio-pet-backend/README.md](apoio-pet-backend/README.md)** - Documentação completa
- **[apoio-pet-backend/API_STRUCTURE.md](apoio-pet-backend/API_STRUCTURE.md)** - Estrutura da API

### Frontend
- **[apoio-pet-frontend/QUICK_START.md](apoio-pet-frontend/QUICK_START.md)** - Início rápido frontend
- **[apoio-pet-frontend/README.md](apoio-pet-frontend/README.md)** - Documentação completa
- **[apoio-pet-frontend/INSTRUCOES.md](apoio-pet-frontend/INSTRUCOES.md)** - Guia de uso detalhado
- **[apoio-pet-frontend/API_INTEGRATION.md](apoio-pet-frontend/API_INTEGRATION.md)** - Integração com API
- **[apoio-pet-frontend/FEATURES.md](apoio-pet-frontend/FEATURES.md)** - Lista de funcionalidades

---

Desenvolvido com ❤️ para ajudar animais abandonados 🐾
