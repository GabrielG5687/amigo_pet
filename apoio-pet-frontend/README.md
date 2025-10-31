# Apoio Pet - Frontend

Frontend moderno e responsivo para o projeto Apoio Pet, desenvolvido com React, TypeScript e TailwindCSS.

## 🚀 Tecnologias

- **React 18** + **TypeScript**
- **Vite** - Build tool rápido
- **TailwindCSS** - Estilização moderna
- **React Router DOM** - Navegação
- **Axios** - Requisições HTTP
- **Zustand** - Gerenciamento de estado
- **React Hook Form** - Formulários
- **Yup** - Validação

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Backend do Apoio Pet rodando (porta 3000)

## 🔧 Instalação

1. Clone o repositório (se ainda não fez)
```bash
git clone <url-do-repositorio>
cd apoio-pet-frontend
```

2. Instale as dependências
```bash
npm install
```

3. Configure as variáveis de ambiente
```bash
cp .env.example .env
```

Edite o arquivo `.env` se necessário:
```
VITE_API_URL=http://localhost:3000
```

## 🎯 Executar o Projeto

### Modo Desenvolvimento
```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

### Build para Produção
```bash
npm run build
```

### Preview da Build
```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── CardAnimal.tsx
│   └── ProtectedRoute.tsx
├── pages/              # Páginas da aplicação
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Adocao.tsx
│   ├── Denunciar.tsx
│   ├── Doar.tsx
│   ├── Sobre.tsx
│   └── Dashboard/      # Páginas do painel administrativo
│       ├── Layout.tsx
│       ├── Animais.tsx
│       ├── Denuncias.tsx
│       ├── Doacoes.tsx
│       └── Usuarios.tsx
├── services/           # Serviços e APIs
│   └── api.ts
├── store/             # Gerenciamento de estado
│   └── authStore.ts
├── App.tsx            # Componente principal
├── main.tsx           # Ponto de entrada
└── index.css          # Estilos globais
```

## 🎨 Funcionalidades

### Páginas Públicas
- **Home** - Página inicial com missão e animais disponíveis
- **Adoção** - Lista de animais para adoção com filtros
- **Denunciar** - Formulário público para denúncias de maus-tratos
- **Doar** - Página de doações com formulário e estatísticas
- **Sobre** - Informações sobre a organização

### Dashboard (Protegido)
- **Animais** - CRUD completo de animais
- **Denúncias** - Gerenciamento de denúncias com atualização de status
- **Doações** - Visualização de doações e estatísticas
- **Usuários** - Gerenciamento de usuários (apenas admin)

## 🔐 Autenticação

O sistema usa JWT para autenticação. Credenciais de teste:

**Administrador:**
- Email: admin@apoiopet.com
- Senha: admin123

**Voluntário:**
- Email: voluntario@apoiopet.com
- Senha: voluntario123

## 🎨 Design

- Layout responsivo e mobile-first
- Paleta de cores: Laranja (primary) e Verde (secondary)
- Componentes reutilizáveis com TailwindCSS
- Interface intuitiva e acessível

## 🔗 Integração com Backend

O frontend se conecta ao backend NestJS através da API REST:

- **Base URL:** `http://localhost:3000`
- **Autenticação:** Bearer Token (JWT)
- **Endpoints:** `/animals`, `/denuncias`, `/doacoes`, `/users`, `/auth`

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Preview da build de produção
- `npm run lint` - Executa o linter

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 👥 Autores

Desenvolvido com ❤️ para ajudar animais abandonados.

---

**Apoio Pet** - Resgatando, cuidando e encontrando lares amorosos 🐾
