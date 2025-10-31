# 📖 Instruções de Uso - Apoio Pet Frontend

## 🚀 Como Iniciar o Projeto

### 1. Certifique-se que o Backend está rodando

Primeiro, inicie o backend NestJS:

```bash
cd apoio-pet-backend
npm run start:dev
```

O backend deve estar rodando em `http://localhost:3000`

### 2. Inicie o Frontend

Em outro terminal:

```bash
cd apoio-pet-frontend
npm run dev
```

O frontend estará disponível em `http://localhost:5173`

## 🎯 Testando a Aplicação

### Acesso Público (Sem Login)

1. **Página Inicial** - `http://localhost:5173/`
   - Visualize a missão do projeto
   - Veja animais disponíveis para adoção
   - Navegue pelas seções

2. **Adoção** - `http://localhost:5173/adocao`
   - Veja todos os animais
   - Filtre por status (disponível, adotado, em tratamento)

3. **Denunciar** - `http://localhost:5173/denunciar`
   - Faça denúncias de maus-tratos (não precisa login)
   - Preencha o formulário e envie

4. **Doar** - `http://localhost:5173/doar`
   - Faça doações
   - Veja estatísticas de doações

5. **Sobre** - `http://localhost:5173/sobre`
   - Conheça a história do projeto

### Acesso Administrativo (Com Login)

#### Login como Administrador

1. Acesse `http://localhost:5173/login`
2. Use as credenciais:
   - **Email:** admin@apoiopet.com
   - **Senha:** admin123
3. Clique em "Entrar"

#### Login como Voluntário

1. Acesse `http://localhost:5173/login`
2. Use as credenciais:
   - **Email:** voluntario@apoiopet.com
   - **Senha:** voluntario123
3. Clique em "Entrar"

### Dashboard (Após Login)

Após fazer login, você será redirecionado para o Dashboard:

#### 1. Gerenciar Animais (`/dashboard/animais`)

**Criar Novo Animal:**
- Clique em "+ Novo Animal"
- Preencha os campos:
  - Nome (obrigatório)
  - Espécie (cachorro, gato, outros)
  - Raça (opcional)
  - Idade (opcional)
  - Status (disponível, adotado, em tratamento)
  - URL da Foto (opcional)
  - Descrição (opcional)
- Clique em "Salvar"

**Editar Animal:**
- Clique em "Editar" na linha do animal
- Modifique os campos desejados
- Clique em "Salvar"

**Excluir Animal:**
- Clique em "Excluir" na linha do animal
- Confirme a exclusão

#### 2. Gerenciar Denúncias (`/dashboard/denuncias`)

**Visualizar Denúncias:**
- Veja todas as denúncias recebidas
- Clique em "Ver Detalhes" para mais informações

**Atualizar Status:**
- Selecione uma denúncia
- No painel lateral, escolha o novo status:
  - Em Análise
  - Resolvida
  - Arquivada

#### 3. Gerenciar Doações (`/dashboard/doacoes`)

**Visualizar Doações:**
- Veja estatísticas:
  - Total arrecadado
  - Número de doações
  - Arrecadação do mês
- Veja lista completa de doações com detalhes

#### 4. Gerenciar Usuários (`/dashboard/usuarios`) - APENAS ADMIN

**Criar Novo Usuário:**
- Clique em "+ Novo Usuário"
- Preencha:
  - Nome
  - Email
  - Senha
  - Função (Voluntário ou Administrador)
- Clique em "Salvar"

**Editar Usuário:**
- Clique em "Editar"
- Modifique os campos
- Deixe a senha em branco para não alterá-la
- Clique em "Salvar"

**Excluir Usuário:**
- Clique em "Excluir"
- Confirme a exclusão

## 🔐 Diferenças entre Admin e Voluntário

### Administrador
- ✅ Acesso total ao dashboard
- ✅ Gerenciar animais
- ✅ Gerenciar denúncias
- ✅ Visualizar doações
- ✅ **Gerenciar usuários** (exclusivo)

### Voluntário
- ✅ Gerenciar animais
- ✅ Gerenciar denúncias
- ✅ Visualizar doações
- ❌ Não pode gerenciar usuários

## 🎨 Recursos da Interface

### Responsividade
- Layout adaptável para desktop, tablet e mobile
- Menu hambúrguer em telas pequenas
- Cards e tabelas responsivas

### Navegação
- Navbar fixa no topo
- Links rápidos para todas as seções
- Indicador de usuário logado
- Botão de logout

### Feedback Visual
- Mensagens de sucesso (verde)
- Mensagens de erro (vermelho)
- Loading states
- Hover effects
- Transições suaves

## 🐛 Solução de Problemas

### Erro de Conexão com API

Se aparecer erro de conexão:

1. Verifique se o backend está rodando:
```bash
curl http://localhost:3000
```

2. Verifique o arquivo `.env`:
```
VITE_API_URL=http://localhost:3000
```

3. Reinicie o frontend:
```bash
npm run dev
```

### Erro 401 (Não Autorizado)

- Faça logout e login novamente
- Verifique se o token não expirou
- Limpe o localStorage do navegador

### Página em Branco

1. Abra o console do navegador (F12)
2. Verifique erros no console
3. Limpe o cache do navegador
4. Reinicie o servidor de desenvolvimento

## 📱 Testando em Dispositivos Móveis

1. Encontre o IP da sua máquina:
```bash
# Linux/Mac
ifconfig | grep inet

# Windows
ipconfig
```

2. Acesse no celular:
```
http://SEU_IP:5173
```

3. Certifique-se que o backend também está acessível:
```
http://SEU_IP:3000
```

## 🎯 Fluxo de Teste Completo

### Teste como Usuário Público

1. Acesse a home
2. Navegue pelos animais disponíveis
3. Faça uma denúncia em `/denunciar`
4. Faça uma doação em `/doar`
5. Leia sobre o projeto em `/sobre`

### Teste como Administrador

1. Faça login como admin
2. Crie um novo animal
3. Edite o animal criado
4. Visualize as denúncias
5. Atualize o status de uma denúncia
6. Veja as estatísticas de doações
7. Crie um novo usuário voluntário
8. Faça logout

### Teste como Voluntário

1. Faça login como voluntário
2. Gerencie animais
3. Gerencie denúncias
4. Visualize doações
5. Tente acessar `/dashboard/usuarios` (deve ser bloqueado)

## 💡 Dicas

- Use o React DevTools para debug
- Monitore as requisições na aba Network
- Teste em diferentes navegadores
- Teste a responsividade com DevTools (F12 > Toggle Device Toolbar)

## 🎉 Pronto!

Agora você tem um frontend completo e funcional para o Apoio Pet! 🐾

Para dúvidas ou problemas, consulte o README.md ou a documentação do backend.
