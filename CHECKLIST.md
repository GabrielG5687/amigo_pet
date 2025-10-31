# ✅ Checklist - Apoio Pet

## 📋 Verificação de Instalação

### Backend

- [ ] Node.js 18+ instalado
- [ ] npm instalado
- [ ] Pasta `apoio-pet-backend` existe
- [ ] Arquivo `.env` configurado
- [ ] Dependências instaladas (`npm install --legacy-peer-deps`)
- [ ] Banco de dados populado (`npm run seed`)
- [ ] Servidor iniciado (`npm run start:dev`)
- [ ] API acessível em http://localhost:3000
- [ ] Swagger acessível em http://localhost:3000/api/docs

### Frontend

- [ ] Node.js 18+ instalado
- [ ] npm instalado
- [ ] Pasta `apoio-pet-frontend` existe
- [ ] Arquivo `.env` configurado
- [ ] Dependências instaladas (`npm install`)
- [ ] Servidor iniciado (`npm run dev`)
- [ ] App acessível em http://localhost:5173
- [ ] Sem erros no console do navegador

## 🔐 Verificação de Autenticação

### Login

- [ ] Página de login acessível
- [ ] Formulário de login funcional
- [ ] Validação de campos funciona
- [ ] Login com admin funciona
- [ ] Login com voluntário funciona
- [ ] Redirecionamento após login funciona
- [ ] Token armazenado no localStorage
- [ ] Navbar mostra usuário logado

### Logout

- [ ] Botão de logout visível quando logado
- [ ] Logout limpa token
- [ ] Logout limpa dados do usuário
- [ ] Redirecionamento após logout funciona

## 📄 Verificação de Páginas Públicas

### Home (/)

- [ ] Página carrega sem erros
- [ ] Hero section visível
- [ ] Seção "Nossa Missão" visível
- [ ] Animais em destaque carregam
- [ ] CTAs funcionam
- [ ] Links de navegação funcionam
- [ ] Responsivo em mobile

### Adoção (/adocao)

- [ ] Lista de animais carrega
- [ ] Filtros funcionam (disponível, adotado, tratamento)
- [ ] Cards de animais exibem informações corretas
- [ ] Badges de status com cores corretas
- [ ] Loading state funciona
- [ ] Empty state funciona (se não houver animais)
- [ ] Responsivo em mobile

### Denunciar (/denunciar)

- [ ] Formulário carrega
- [ ] Todos os campos visíveis
- [ ] Validação funciona
- [ ] Select de tipo funciona
- [ ] Textarea aceita texto
- [ ] Campos opcionais funcionam
- [ ] Envio funciona
- [ ] Mensagem de sucesso aparece
- [ ] Formulário reseta após envio
- [ ] Responsivo em mobile

### Doar (/doar)

- [ ] Formulário carrega
- [ ] Estatísticas carregam
- [ ] Total arrecadado correto
- [ ] Número de doações correto
- [ ] Formulário funciona
- [ ] Validação funciona
- [ ] Envio funciona
- [ ] Estatísticas atualizam após doação
- [ ] Informações laterais visíveis
- [ ] Responsivo em mobile

### Sobre (/sobre)

- [ ] Página carrega
- [ ] Todas as seções visíveis
- [ ] Estatísticas visíveis
- [ ] Informações de contato corretas
- [ ] Links funcionam
- [ ] Responsivo em mobile

## 🔒 Verificação do Dashboard

### Acesso

- [ ] Dashboard acessível apenas logado
- [ ] Redirecionamento se não logado
- [ ] Sidebar visível
- [ ] Menu de navegação funciona
- [ ] Informações do usuário visíveis
- [ ] Badge de role correto

### Animais (/dashboard/animais)

- [ ] Lista de animais carrega
- [ ] Tabela exibe dados corretos
- [ ] Botão "+ Novo Animal" funciona
- [ ] Formulário de criação funciona
- [ ] Validação funciona
- [ ] Criar animal funciona
- [ ] Editar animal funciona
- [ ] Excluir animal funciona (com confirmação)
- [ ] Tabela atualiza após operações

### Denúncias (/dashboard/denuncias)

- [ ] Lista de denúncias carrega
- [ ] Tabela exibe dados corretos
- [ ] Badges de status com cores corretas
- [ ] Botão "Ver Detalhes" funciona
- [ ] Painel lateral exibe informações
- [ ] Botões de atualização de status funcionam
- [ ] Status atualiza corretamente
- [ ] Tabela atualiza após atualização

### Doações (/dashboard/doacoes)

- [ ] Estatísticas carregam
- [ ] Cards de estatísticas com valores corretos
- [ ] Tabela de doações carrega
- [ ] Dados exibidos corretamente
- [ ] Formatação de valores correta
- [ ] Formatação de datas correta

### Usuários (/dashboard/usuarios) - ADMIN ONLY

- [ ] Acessível apenas para admin
- [ ] Voluntário é redirecionado
- [ ] Lista de usuários carrega
- [ ] Botão "+ Novo Usuário" funciona
- [ ] Formulário de criação funciona
- [ ] Criar usuário funciona
- [ ] Editar usuário funciona
- [ ] Senha opcional na edição
- [ ] Excluir usuário funciona (com confirmação)
- [ ] Tabela atualiza após operações

## 🎨 Verificação de UI/UX

### Design

- [ ] Cores consistentes (laranja e verde)
- [ ] Tipografia legível
- [ ] Espaçamentos adequados
- [ ] Sombras e bordas consistentes
- [ ] Ícones visíveis e apropriados

### Responsividade

- [ ] Mobile (< 768px) funciona
- [ ] Tablet (768px - 1024px) funciona
- [ ] Desktop (> 1024px) funciona
- [ ] Menu adaptativo em mobile
- [ ] Tabelas com scroll horizontal em mobile
- [ ] Cards empilham corretamente

### Interatividade

- [ ] Hover effects funcionam
- [ ] Transições suaves
- [ ] Loading states visíveis
- [ ] Mensagens de erro claras
- [ ] Mensagens de sucesso claras
- [ ] Confirmações de exclusão funcionam

## 🔄 Verificação de Integração

### API

- [ ] Requisições GET funcionam
- [ ] Requisições POST funcionam
- [ ] Requisições PATCH funcionam
- [ ] Requisições DELETE funcionam
- [ ] Token JWT enviado automaticamente
- [ ] Erros 401 redirecionam para login
- [ ] Erros são tratados corretamente

### Estado

- [ ] Estado de autenticação persiste
- [ ] Reload da página mantém login
- [ ] Logout limpa estado
- [ ] Listas atualizam após operações
- [ ] Formulários resetam após envio

## 🧪 Verificação de Funcionalidades

### Autenticação

- [ ] Login funciona
- [ ] Logout funciona
- [ ] Token expira corretamente
- [ ] Refresh de página mantém sessão
- [ ] Rotas protegidas funcionam

### CRUD Animais

- [ ] Create funciona
- [ ] Read funciona
- [ ] Update funciona
- [ ] Delete funciona

### CRUD Usuários (Admin)

- [ ] Create funciona
- [ ] Read funciona
- [ ] Update funciona
- [ ] Delete funciona

### Denúncias

- [ ] Criar denúncia pública funciona
- [ ] Listar denúncias funciona
- [ ] Atualizar status funciona
- [ ] Ver detalhes funciona

### Doações

- [ ] Criar doação pública funciona
- [ ] Listar doações funciona
- [ ] Estatísticas calculam corretamente

## 📊 Verificação de Performance

### Backend

- [ ] API responde em < 100ms
- [ ] Sem memory leaks
- [ ] Conexão com banco estável
- [ ] Seeds funcionam corretamente

### Frontend

- [ ] First load < 2s
- [ ] Navegação fluida
- [ ] Sem re-renders desnecessários
- [ ] Imagens carregam corretamente
- [ ] Build size aceitável (< 1MB)

## 🔐 Verificação de Segurança

### Backend

- [ ] Senhas com hash
- [ ] JWT com expiração
- [ ] Guards funcionam
- [ ] Validação de dados funciona
- [ ] CORS configurado
- [ ] Helmet configurado

### Frontend

- [ ] Token em localStorage
- [ ] Validação client-side
- [ ] Sanitização de inputs
- [ ] Rotas protegidas
- [ ] Sem dados sensíveis expostos

## 📚 Verificação de Documentação

### Backend

- [ ] README.md completo
- [ ] COMECE_AQUI.md existe
- [ ] API_STRUCTURE.md existe
- [ ] Swagger funciona
- [ ] Exemplos HTTP funcionam

### Frontend

- [ ] README.md completo
- [ ] QUICK_START.md existe
- [ ] INSTRUCOES.md existe
- [ ] API_INTEGRATION.md existe
- [ ] PROJECT_STRUCTURE.md existe

## 🚀 Verificação de Deploy

### Preparação

- [ ] .env.example criado
- [ ] .gitignore configurado
- [ ] Build de produção funciona
- [ ] Variáveis de ambiente documentadas
- [ ] Instruções de deploy documentadas

### Backend

- [ ] Build funciona (`npm run build`)
- [ ] Migrations funcionam
- [ ] Seeds funcionam
- [ ] Pronto para deploy

### Frontend

- [ ] Build funciona (`npm run build`)
- [ ] Preview funciona (`npm run preview`)
- [ ] Variáveis de ambiente configuradas
- [ ] Pronto para deploy

## ✅ Checklist Final

- [ ] Todos os itens acima verificados
- [ ] Sem erros no console
- [ ] Sem warnings críticos
- [ ] Documentação completa
- [ ] Código limpo e organizado
- [ ] Pronto para apresentação
- [ ] Pronto para produção

---

## 🎯 Status

```
Total de Itens: 200+
Verificados: ___
Pendentes: ___
Progresso: ___%
```

---

## 📝 Notas

Use este checklist para garantir que tudo está funcionando corretamente antes de:
- Fazer deploy
- Apresentar o projeto
- Entregar para cliente
- Fazer release

---

**✅ Projeto verificado e aprovado! 🚀**
