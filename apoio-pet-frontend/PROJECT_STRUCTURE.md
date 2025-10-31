# 📁 Estrutura do Projeto - Apoio Pet Frontend

## 🌳 Árvore de Diretórios

```
apoio-pet-frontend/
├── public/                      # Arquivos públicos estáticos
├── src/                         # Código fonte
│   ├── components/              # Componentes reutilizáveis
│   │   ├── CardAnimal.tsx      # Card para exibir animal
│   │   ├── Footer.tsx          # Rodapé do site
│   │   ├── Navbar.tsx          # Barra de navegação
│   │   └── ProtectedRoute.tsx  # HOC para rotas protegidas
│   │
│   ├── pages/                   # Páginas da aplicação
│   │   ├── Dashboard/          # Páginas do painel admin
│   │   │   ├── Animais.tsx    # CRUD de animais
│   │   │   ├── Denuncias.tsx  # Gerenciar denúncias
│   │   │   ├── Doacoes.tsx    # Visualizar doações
│   │   │   ├── Layout.tsx     # Layout do dashboard
│   │   │   └── Usuarios.tsx   # CRUD de usuários (admin)
│   │   │
│   │   ├── Adocao.tsx          # Lista de animais para adoção
│   │   ├── Denunciar.tsx       # Formulário de denúncia
│   │   ├── Doar.tsx            # Página de doações
│   │   ├── Home.tsx            # Página inicial
│   │   ├── Login.tsx           # Página de login
│   │   └── Sobre.tsx           # Sobre o projeto
│   │
│   ├── services/                # Serviços e APIs
│   │   └── api.ts              # Configuração do Axios
│   │
│   ├── store/                   # Gerenciamento de estado
│   │   └── authStore.ts        # Store de autenticação (Zustand)
│   │
│   ├── App.tsx                  # Componente principal
│   ├── main.tsx                 # Ponto de entrada
│   └── index.css                # Estilos globais (Tailwind)
│
├── .env                         # Variáveis de ambiente (local)
├── .env.example                 # Exemplo de variáveis de ambiente
├── .gitignore                   # Arquivos ignorados pelo Git
├── API_INTEGRATION.md           # Documentação de integração com API
├── INSTRUCOES.md                # Guia detalhado de uso
├── PROJECT_STRUCTURE.md         # Este arquivo
├── QUICK_START.md               # Guia rápido de início
├── README.md                    # Documentação principal
├── index.html                   # HTML principal
├── package.json                 # Dependências e scripts
├── postcss.config.js            # Configuração do PostCSS
├── tailwind.config.js           # Configuração do Tailwind
├── tsconfig.json                # Configuração do TypeScript
└── vite.config.ts               # Configuração do Vite
```

## 📦 Componentes

### `components/CardAnimal.tsx`
**Propósito:** Exibir informações de um animal em formato de card

**Props:**
```typescript
interface CardAnimalProps {
  animal: {
    id: number;
    nome: string;
    especie: string;
    raca?: string;
    idade?: number;
    status: string;
    foto_url?: string;
    descricao?: string;
  };
}
```

**Uso:**
```tsx
<CardAnimal animal={animal} />
```

---

### `components/Footer.tsx`
**Propósito:** Rodapé do site com links e informações de contato

**Características:**
- Links rápidos
- Informações de contato
- Copyright dinâmico

---

### `components/Navbar.tsx`
**Propósito:** Barra de navegação principal

**Características:**
- Links para páginas públicas
- Botão de login/logout
- Indicador de usuário logado
- Responsivo

---

### `components/ProtectedRoute.tsx`
**Propósito:** HOC para proteger rotas que requerem autenticação

**Props:**
```typescript
interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}
```

**Uso:**
```tsx
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>

<ProtectedRoute requireAdmin>
  <AdminOnlyPage />
</ProtectedRoute>
```

## 📄 Páginas

### Páginas Públicas

#### `pages/Home.tsx`
- Hero section
- Missão do projeto
- Animais em destaque
- Call to action

#### `pages/Adocao.tsx`
- Lista de animais
- Filtros por status
- Cards de animais

#### `pages/Denunciar.tsx`
- Formulário de denúncia
- Validação com React Hook Form
- Envio sem necessidade de login

#### `pages/Doar.tsx`
- Formulário de doação
- Estatísticas de doações
- Informações sobre uso das doações

#### `pages/Sobre.tsx`
- História do projeto
- Missão, visão e valores
- Estatísticas
- Como ajudar

#### `pages/Login.tsx`
- Formulário de login
- Validação
- Redirecionamento após login

### Páginas do Dashboard (Protegidas)

#### `pages/Dashboard/Layout.tsx`
- Sidebar com menu
- Outlet para páginas filhas
- Informações do usuário

#### `pages/Dashboard/Animais.tsx`
- CRUD completo de animais
- Tabela com listagem
- Formulário inline
- Edição e exclusão

#### `pages/Dashboard/Denuncias.tsx`
- Lista de denúncias
- Detalhes em painel lateral
- Atualização de status

#### `pages/Dashboard/Doacoes.tsx`
- Estatísticas de doações
- Tabela de doações
- Total arrecadado

#### `pages/Dashboard/Usuarios.tsx` (Admin Only)
- CRUD de usuários
- Gerenciamento de roles
- Tabela com listagem

## 🔧 Serviços

### `services/api.ts`
**Propósito:** Configuração centralizada do Axios

**Características:**
- Base URL configurável
- Interceptor para adicionar token JWT
- Interceptor para tratar erros 401
- Headers padrão

**Uso:**
```typescript
import api from '../services/api';

// GET
const response = await api.get('/animals');

// POST
const response = await api.post('/animals', data);

// PATCH
const response = await api.patch('/animals/1', data);

// DELETE
const response = await api.delete('/animals/1');
```

## 🗄️ Store

### `store/authStore.ts`
**Propósito:** Gerenciamento de estado de autenticação com Zustand

**Estado:**
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
}
```

**Uso:**
```typescript
import { useAuthStore } from '../store/authStore';

function Component() {
  const { user, isAuthenticated, login, logout } = useAuthStore();
  
  // ...
}
```

## 🎨 Estilos

### `index.css`
**Propósito:** Estilos globais e classes utilitárias do Tailwind

**Classes Customizadas:**
- `.btn-primary` - Botão primário (laranja)
- `.btn-secondary` - Botão secundário (verde)
- `.btn-outline` - Botão com borda
- `.card` - Card com sombra
- `.input-field` - Campo de input estilizado

**Uso:**
```tsx
<button className="btn-primary">Clique Aqui</button>
<div className="card">Conteúdo</div>
<input className="input-field" />
```

## ⚙️ Configurações

### `tailwind.config.js`
- Cores customizadas (primary, secondary)
- Configuração de conteúdo
- Plugins

### `vite.config.ts`
- Configuração do Vite
- Plugins do React
- Alias de paths

### `tsconfig.json`
- Configuração do TypeScript
- Strict mode
- Module resolution

## 🔐 Autenticação

### Fluxo de Autenticação

1. **Login:**
   - Usuário envia credenciais
   - Backend retorna token JWT
   - Token é armazenado no localStorage
   - Estado global é atualizado

2. **Requisições Autenticadas:**
   - Interceptor adiciona token no header
   - `Authorization: Bearer <token>`

3. **Logout:**
   - Token é removido do localStorage
   - Estado global é limpo
   - Redirecionamento para home

4. **Verificação:**
   - Ao carregar app, verifica token no localStorage
   - Se válido, restaura estado de autenticação

## 🛣️ Rotas

### Estrutura de Rotas

```typescript
/                           # Home (público)
/login                      # Login (público)
/adocao                     # Adoção (público)
/denunciar                  # Denunciar (público)
/doar                       # Doar (público)
/sobre                      # Sobre (público)
/dashboard                  # Dashboard (protegido)
  ├── /animais             # Gerenciar animais
  ├── /denuncias           # Gerenciar denúncias
  ├── /doacoes             # Visualizar doações
  └── /usuarios            # Gerenciar usuários (admin)
```

## 📊 Fluxo de Dados

### Exemplo: Carregar Animais

```
Component (Animais.tsx)
    ↓
useEffect() → loadAnimais()
    ↓
api.get('/animals')
    ↓
Axios Interceptor (adiciona token)
    ↓
Backend API
    ↓
Response
    ↓
setAnimais(response.data)
    ↓
Re-render com dados
```

## 🔄 Estado da Aplicação

### Estado Global (Zustand)
- Autenticação (user, token)

### Estado Local (useState)
- Listas de dados (animais, denúncias, etc.)
- Estados de loading
- Estados de formulários
- Mensagens de erro/sucesso

## 📱 Responsividade

### Breakpoints (Tailwind)
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Estratégia
- Mobile-first
- Grid responsivo
- Menu hambúrguer em mobile
- Tabelas com scroll horizontal

## 🎯 Boas Práticas Implementadas

✅ TypeScript para type safety
✅ Componentes reutilizáveis
✅ Separação de concerns
✅ Estado global centralizado
✅ Validação de formulários
✅ Tratamento de erros
✅ Loading states
✅ Rotas protegidas
✅ Interceptors para autenticação
✅ Código limpo e organizado

## 📚 Dependências Principais

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.x",
  "axios": "^1.x",
  "zustand": "^5.x",
  "react-hook-form": "^7.x",
  "yup": "^1.x",
  "tailwindcss": "^3.x"
}
```

## 🚀 Performance

### Otimizações
- Lazy loading de rotas (pode ser implementado)
- Memoização de componentes (pode ser implementado)
- Debounce em buscas (pode ser implementado)
- Paginação (pode ser implementado)

## 🔮 Próximos Passos

Possíveis melhorias:
- [ ] React Query para cache
- [ ] Lazy loading de rotas
- [ ] Testes unitários
- [ ] Testes E2E
- [ ] PWA
- [ ] Dark mode
- [ ] Internacionalização (i18n)
- [ ] Upload de imagens
- [ ] Notificações push

---

**Estrutura criada para ser escalável, manutenível e fácil de entender! 🚀**
