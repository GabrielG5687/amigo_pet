# ⚡ Início Rápido - Apoio Pet

## 🚀 3 Passos para Rodar o Projeto

### 1️⃣ Backend (Terminal 1)

```bash
cd apoio-pet-backend
npm install --legacy-peer-deps
npm run seed
npm run start:dev
```

✅ **Backend rodando em:** http://localhost:3000

---

### 2️⃣ Frontend (Terminal 2)

```bash
cd apoio-pet-frontend
npm install
npm run dev
```

✅ **Frontend rodando em:** http://localhost:5173

---

### 3️⃣ Acessar e Testar

Abra seu navegador em: **http://localhost:5173**

---

## 🔑 Login

### Administrador
```
Email: admin@apoiopet.com
Senha: admin123
```

### Voluntário
```
Email: voluntario@apoiopet.com
Senha: voluntario123
```

---

## 📱 Páginas para Testar

### Públicas (Sem Login)
- **Home**: http://localhost:5173/
- **Adoção**: http://localhost:5173/adocao
- **Denunciar**: http://localhost:5173/denunciar
- **Doar**: http://localhost:5173/doar
- **Sobre**: http://localhost:5173/sobre

### Dashboard (Com Login)
- **Animais**: http://localhost:5173/dashboard/animais
- **Denúncias**: http://localhost:5173/dashboard/denuncias
- **Doações**: http://localhost:5173/dashboard/doacoes
- **Usuários**: http://localhost:5173/dashboard/usuarios (admin)

---

## 🎯 Teste Rápido

1. ✅ Acesse a home
2. ✅ Veja os animais disponíveis
3. ✅ Faça uma denúncia (sem login)
4. ✅ Faça uma doação (sem login)
5. ✅ Faça login como admin
6. ✅ Crie um novo animal
7. ✅ Gerencie denúncias
8. ✅ Veja estatísticas de doações

---

## 📚 Documentação Completa

### Backend
- [COMECE_AQUI.md](apoio-pet-backend/COMECE_AQUI.md)
- [README.md](apoio-pet-backend/README.md)

### Frontend
- [QUICK_START.md](apoio-pet-frontend/QUICK_START.md)
- [README.md](apoio-pet-frontend/README.md)

### Geral
- [PROJETO_COMPLETO.md](PROJETO_COMPLETO.md)
- [CHECKLIST.md](CHECKLIST.md)

---

## 🐛 Problemas?

### Backend não inicia
```bash
# Verifique se a porta 3000 está livre
lsof -i :3000

# Reinstale as dependências
cd apoio-pet-backend
rm -rf node_modules
npm install --legacy-peer-deps
```

### Frontend não inicia
```bash
# Verifique se a porta 5173 está livre
lsof -i :5173

# Reinstale as dependências
cd apoio-pet-frontend
rm -rf node_modules
npm install
```

### Erro de conexão
```bash
# Verifique se o backend está rodando
curl http://localhost:3000

# Verifique o arquivo .env do frontend
cat apoio-pet-frontend/.env
# Deve conter: VITE_API_URL=http://localhost:3000
```

---

## 🎉 Pronto!

Agora você tem um projeto full stack completo rodando! 🚀

**Próximos passos:**
1. Explore todas as funcionalidades
2. Leia a documentação completa
3. Customize para suas necessidades
4. Faça deploy em produção

---

## 📊 Status

```
┌─────────────────────────────────────┐
│  ✅ Backend: http://localhost:3000  │
│  ✅ Frontend: http://localhost:5173 │
│  ✅ Swagger: /api/docs              │
│  ✅ Pronto para usar!               │
└─────────────────────────────────────┘
```

---

**🐾 Apoio Pet - Salvando vidas! 🐾**
