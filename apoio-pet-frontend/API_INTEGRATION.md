# 🔌 Integração com API - Apoio Pet

## 📡 Configuração da API

### Arquivo: `src/services/api.ts`

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## 🔐 Autenticação

### Login

```typescript
// POST /auth/login
const response = await api.post('/auth/login', {
  email: 'admin@apoiopet.com',
  senha: 'admin123'
});

// Resposta
{
  access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  user: {
    id: 1,
    nome: 'Admin',
    email: 'admin@apoiopet.com',
    role: 'admin'
  }
}
```

### Armazenamento do Token

```typescript
localStorage.setItem('token', access_token);
localStorage.setItem('user', JSON.stringify(user));
```

## 🐾 Animais

### Listar Todos os Animais

```typescript
// GET /animals
const response = await api.get('/animals');

// Com filtros
const response = await api.get('/animals?status=disponivel&limit=10');
```

### Buscar Animal por ID

```typescript
// GET /animals/:id
const response = await api.get('/animals/1');
```

### Criar Animal

```typescript
// POST /animals
const response = await api.post('/animals', {
  nome: 'Rex',
  especie: 'cachorro',
  raca: 'Labrador',
  idade: 3,
  status: 'disponivel',
  descricao: 'Cachorro dócil e brincalhão',
  foto_url: 'https://example.com/rex.jpg'
});
```

### Atualizar Animal

```typescript
// PATCH /animals/:id
const response = await api.patch('/animals/1', {
  status: 'adotado'
});
```

### Excluir Animal

```typescript
// DELETE /animals/:id
const response = await api.delete('/animals/1');
```

## 📢 Denúncias

### Listar Denúncias

```typescript
// GET /denuncias
const response = await api.get('/denuncias');

// Com filtros
const response = await api.get('/denuncias?status=pendente');
```

### Criar Denúncia (Público - Sem Token)

```typescript
// POST /denuncias
const response = await api.post('/denuncias', {
  tipo: 'maus-tratos',
  descricao: 'Animal sendo maltratado na rua X',
  localizacao: 'Rua X, 123 - Bairro Y',
  nome_denunciante: 'João Silva', // opcional
  contato_denunciante: '11999999999' // opcional
});
```

### Atualizar Status da Denúncia

```typescript
// PATCH /denuncias/:id
const response = await api.patch('/denuncias/1', {
  status: 'em_analise'
});

// Status possíveis: pendente, em_analise, resolvida, arquivada
```

### Buscar Denúncia por ID

```typescript
// GET /denuncias/:id
const response = await api.get('/denuncias/1');
```

## 💰 Doações

### Listar Doações

```typescript
// GET /doacoes
const response = await api.get('/doacoes');
```

### Criar Doação (Público - Sem Token)

```typescript
// POST /doacoes
const response = await api.post('/doacoes', {
  tipo: 'dinheiro',
  valor: 100.00,
  nome_doador: 'Maria Santos', // opcional
  email_doador: 'maria@email.com' // opcional
});

// Tipos possíveis: dinheiro, racao, medicamentos, outros
```

### Buscar Doação por ID

```typescript
// GET /doacoes/:id
const response = await api.get('/doacoes/1');
```

## 👥 Usuários (Apenas Admin)

### Listar Usuários

```typescript
// GET /users
const response = await api.get('/users');
```

### Criar Usuário

```typescript
// POST /users
const response = await api.post('/users', {
  nome: 'Novo Voluntário',
  email: 'voluntario@email.com',
  senha: 'senha123',
  role: 'voluntario' // ou 'admin'
});
```

### Atualizar Usuário

```typescript
// PATCH /users/:id
const response = await api.patch('/users/1', {
  nome: 'Nome Atualizado',
  email: 'novo@email.com',
  role: 'admin'
  // senha é opcional
});
```

### Excluir Usuário

```typescript
// DELETE /users/:id
const response = await api.delete('/users/1');
```

## 🔄 Tratamento de Erros

### Exemplo de Tratamento

```typescript
try {
  const response = await api.post('/animals', data);
  console.log('Sucesso:', response.data);
} catch (error) {
  if (error.response) {
    // Erro da API
    console.error('Erro:', error.response.data.message);
    console.error('Status:', error.response.status);
  } else if (error.request) {
    // Sem resposta do servidor
    console.error('Servidor não respondeu');
  } else {
    // Erro na configuração
    console.error('Erro:', error.message);
  }
}
```

### Erros Comuns

| Status | Significado | Solução |
|--------|-------------|---------|
| 400 | Bad Request | Verifique os dados enviados |
| 401 | Unauthorized | Faça login novamente |
| 403 | Forbidden | Sem permissão (precisa ser admin) |
| 404 | Not Found | Recurso não encontrado |
| 500 | Server Error | Erro no servidor backend |

## 🎯 Exemplos de Uso nos Componentes

### Exemplo 1: Carregar Animais

```typescript
import { useEffect, useState } from 'react';
import api from '../services/api';

function AnimaisList() {
  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnimais();
  }, []);

  const loadAnimais = async () => {
    try {
      const response = await api.get('/animals');
      setAnimais(response.data);
    } catch (error) {
      console.error('Erro ao carregar animais:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div>
      {animais.map(animal => (
        <div key={animal.id}>{animal.nome}</div>
      ))}
    </div>
  );
}
```

### Exemplo 2: Criar Denúncia

```typescript
import { useForm } from 'react-hook-form';
import api from '../services/api';

function DenunciaForm() {
  const { register, handleSubmit } = useForm();
  const [success, setSuccess] = useState(false);

  const onSubmit = async (data) => {
    try {
      await api.post('/denuncias', data);
      setSuccess(true);
    } catch (error) {
      console.error('Erro ao enviar denúncia:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('tipo')} />
      <textarea {...register('descricao')} />
      <input {...register('localizacao')} />
      <button type="submit">Enviar</button>
      {success && <p>Denúncia enviada com sucesso!</p>}
    </form>
  );
}
```

### Exemplo 3: Login com Zustand

```typescript
import { create } from 'zustand';
import api from '../services/api';

interface AuthState {
  user: User | null;
  token: string | null;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,

  login: async (email, senha) => {
    const response = await api.post('/auth/login', { email, senha });
    const { access_token, user } = response.data;
    
    localStorage.setItem('token', access_token);
    localStorage.setItem('user', JSON.stringify(user));
    
    set({ token: access_token, user });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ user: null, token: null });
  },
}));
```

## 🔒 Rotas Protegidas

### Rotas Públicas (Sem Token)
- POST /auth/login
- GET /animals
- GET /animals/:id
- POST /denuncias
- GET /doacoes
- POST /doacoes

### Rotas Protegidas (Requer Token)
- POST /animals
- PATCH /animals/:id
- DELETE /animals/:id
- GET /denuncias
- PATCH /denuncias/:id
- GET /users (admin)
- POST /users (admin)
- PATCH /users/:id (admin)
- DELETE /users/:id (admin)

## 📊 Estrutura de Dados

### Animal
```typescript
{
  id: number;
  nome: string;
  especie: 'cachorro' | 'gato' | 'outros';
  raca?: string;
  idade?: number;
  status: 'disponivel' | 'adotado' | 'tratamento';
  descricao?: string;
  foto_url?: string;
  created_at: string;
  updated_at: string;
}
```

### Denúncia
```typescript
{
  id: number;
  tipo: 'maus-tratos' | 'abandono' | 'animal-ferido' | 'outros';
  descricao: string;
  localizacao: string;
  status: 'pendente' | 'em_analise' | 'resolvida' | 'arquivada';
  nome_denunciante?: string;
  contato_denunciante?: string;
  created_at: string;
  updated_at: string;
}
```

### Doação
```typescript
{
  id: number;
  tipo: 'dinheiro' | 'racao' | 'medicamentos' | 'outros';
  valor: number;
  nome_doador?: string;
  email_doador?: string;
  created_at: string;
}
```

### Usuário
```typescript
{
  id: number;
  nome: string;
  email: string;
  role: 'admin' | 'voluntario';
  created_at: string;
  updated_at: string;
}
```

## 🚀 Dicas de Performance

1. **Use React Query ou SWR** para cache de dados
2. **Implemente paginação** para listas grandes
3. **Debounce** em campos de busca
4. **Loading states** para melhor UX
5. **Error boundaries** para capturar erros

## 📝 Notas Importantes

- Todas as datas são retornadas em formato ISO 8601
- Valores monetários são em formato decimal (ex: 100.50)
- O token JWT expira após 24 horas
- Sempre valide os dados no frontend antes de enviar
- Use HTTPS em produção

---

Para mais detalhes sobre os endpoints, consulte a documentação do backend em `apoio-pet-backend/API_STRUCTURE.md`
