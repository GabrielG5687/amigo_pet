# ⚡ Quick Start - Apoio Pet Frontend

## 🚀 Início Rápido (3 passos)

### 1️⃣ Instalar Dependências
```bash
cd apoio-pet-frontend
npm install
```

### 2️⃣ Configurar Ambiente
```bash
cp .env.example .env
```

### 3️⃣ Iniciar Aplicação
```bash
npm run dev
```

✅ Pronto! Acesse: **http://localhost:5173**

---

## 🔑 Credenciais de Teste

### Admin
- **Email:** admin@apoiopet.com
- **Senha:** admin123

### Voluntário
- **Email:** voluntario@apoiopet.com
- **Senha:** voluntario123

---

## 📱 Páginas Principais

| Rota | Descrição | Acesso |
|------|-----------|--------|
| `/` | Home | Público |
| `/adocao` | Lista de animais | Público |
| `/denunciar` | Formulário de denúncia | Público |
| `/doar` | Página de doações | Público |
| `/sobre` | Sobre o projeto | Público |
| `/login` | Login | Público |
| `/dashboard` | Painel administrativo | Protegido |

---

## 🎯 Teste Rápido

1. Abra **http://localhost:5173**
2. Navegue pela home
3. Clique em **"Login"**
4. Use: **admin@apoiopet.com** / **admin123**
5. Explore o **Dashboard**

---

## ⚠️ Pré-requisitos

- ✅ Node.js 18+
- ✅ Backend rodando em `http://localhost:3000`

### Iniciar Backend
```bash
cd apoio-pet-backend
npm run start:dev
```

---

## 🛠️ Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Preview
npm run preview

# Lint
npm run lint
```

---

## 🐛 Problemas Comuns

### Erro de Conexão
```bash
# Verifique se o backend está rodando
curl http://localhost:3000
```

### Porta em Uso
```bash
# Mude a porta no vite.config.ts
server: { port: 5174 }
```

### Cache
```bash
# Limpe o cache
rm -rf node_modules/.vite
npm run dev
```

---

## 📚 Documentação Completa

- **README.md** - Documentação completa
- **INSTRUCOES.md** - Guia detalhado de uso
- **API_INTEGRATION.md** - Integração com API

---

## 🎨 Stack Tecnológica

- React 18 + TypeScript
- Vite
- TailwindCSS
- React Router DOM
- Axios
- Zustand
- React Hook Form

---

## 💡 Dica

Use o **React DevTools** para debug:
- Chrome: [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- Firefox: [React DevTools](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

---

## 🤝 Suporte

Encontrou algum problema? Consulte:
1. **INSTRUCOES.md** - Guia detalhado
2. **README.md** - Documentação completa
3. Console do navegador (F12)

---

**Apoio Pet** 🐾 - Desenvolvido com ❤️ para ajudar animais
