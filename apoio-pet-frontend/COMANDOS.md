# 🛠️ Comandos Úteis - Apoio Pet Frontend

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Instalar dependência específica
npm install <pacote>

# Instalar dependência de desenvolvimento
npm install -D <pacote>
```

## 🚀 Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Iniciar em porta específica
npm run dev -- --port 3001

# Iniciar e abrir no navegador
npm run dev -- --open

# Iniciar com host exposto (para testar em outros dispositivos)
npm run dev -- --host
```

## 🏗️ Build

```bash
# Criar build de produção
npm run build

# Preview da build
npm run preview

# Build e preview
npm run build && npm run preview
```

## 🧹 Limpeza

```bash
# Limpar node_modules
rm -rf node_modules

# Limpar cache do Vite
rm -rf node_modules/.vite

# Limpar build
rm -rf dist

# Limpar tudo e reinstalar
rm -rf node_modules dist node_modules/.vite && npm install
```

## 🔍 Lint e Formatação

```bash
# Executar ESLint
npm run lint

# Corrigir problemas automaticamente
npm run lint -- --fix
```

## 🧪 Testes (se configurado)

```bash
# Executar testes
npm test

# Executar testes em modo watch
npm test -- --watch

# Executar testes com coverage
npm test -- --coverage
```

## 📊 Análise

```bash
# Analisar tamanho do bundle
npm run build -- --mode analyze

# Ver dependências desatualizadas
npm outdated

# Atualizar dependências
npm update
```

## 🔧 Vite

```bash
# Otimizar dependências
npm run dev -- --force

# Limpar cache e reiniciar
rm -rf node_modules/.vite && npm run dev
```

## 🌐 Variáveis de Ambiente

```bash
# Copiar exemplo
cp .env.example .env

# Editar variáveis
nano .env
# ou
code .env

# Verificar variáveis (no código)
console.log(import.meta.env.VITE_API_URL)
```

## 📱 Teste em Dispositivos Móveis

```bash
# Descobrir IP da máquina
# Linux/Mac
ifconfig | grep inet
# ou
ip addr show

# Windows
ipconfig

# Iniciar com host exposto
npm run dev -- --host

# Acessar de outro dispositivo
# http://SEU_IP:5173
```

## 🐛 Debug

```bash
# Modo verbose
npm run dev -- --debug

# Ver logs do Vite
npm run dev -- --logLevel info

# Limpar cache e reiniciar
rm -rf node_modules/.vite && npm run dev
```

## 📦 Gerenciamento de Pacotes

```bash
# Listar pacotes instalados
npm list

# Listar pacotes desatualizados
npm outdated

# Atualizar pacote específico
npm update <pacote>

# Remover pacote
npm uninstall <pacote>

# Verificar vulnerabilidades
npm audit

# Corrigir vulnerabilidades
npm audit fix
```

## 🔄 Git

```bash
# Inicializar repositório
git init

# Adicionar arquivos
git add .

# Commit
git commit -m "feat: adicionar frontend React"

# Push
git push origin main

# Ver status
git status

# Ver diferenças
git diff
```

## 🚀 Deploy

### Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy para produção
vercel --prod
```

### Netlify

```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy

# Deploy para produção
netlify deploy --prod
```

### Build Manual

```bash
# Criar build
npm run build

# Arquivos estarão em ./dist
# Fazer upload para seu servidor
```

## 🔍 Troubleshooting

### Erro de Porta em Uso

```bash
# Encontrar processo usando a porta
lsof -i :5173

# Matar processo
kill -9 <PID>

# Ou usar outra porta
npm run dev -- --port 3001
```

### Erro de Módulo Não Encontrado

```bash
# Reinstalar dependências
rm -rf node_modules package-lock.json
npm install
```

### Erro de Cache

```bash
# Limpar cache do Vite
rm -rf node_modules/.vite

# Limpar cache do npm
npm cache clean --force
```

### Erro de TypeScript

```bash
# Verificar erros
npx tsc --noEmit

# Reiniciar servidor TypeScript (VS Code)
# Ctrl+Shift+P > TypeScript: Restart TS Server
```

## 📊 Performance

```bash
# Analisar bundle
npm run build
npx vite-bundle-visualizer

# Verificar tamanho
du -sh dist/

# Comprimir arquivos
gzip -k dist/assets/*.js
```

## 🔐 Segurança

```bash
# Verificar vulnerabilidades
npm audit

# Corrigir vulnerabilidades automáticas
npm audit fix

# Corrigir forçando breaking changes
npm audit fix --force

# Ver relatório detalhado
npm audit --json
```

## 📝 Logs

```bash
# Ver logs do npm
npm config get logs-dir

# Limpar logs
npm cache clean --force
```

## 🎯 Comandos Rápidos

```bash
# Desenvolvimento rápido
npm run dev

# Build e preview
npm run build && npm run preview

# Limpar e reinstalar
rm -rf node_modules && npm install

# Atualizar tudo
npm update && npm audit fix

# Deploy rápido (Vercel)
npm run build && vercel --prod
```

## 🔄 Scripts Customizados (adicionar ao package.json)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "clean": "rm -rf node_modules dist node_modules/.vite",
    "reinstall": "npm run clean && npm install",
    "deploy": "npm run build && vercel --prod"
  }
}
```

## 💡 Dicas

1. **Use `--host`** para testar em dispositivos móveis
2. **Limpe o cache** se tiver problemas estranhos
3. **Use `--force`** para reotimizar dependências
4. **Verifique o console** do navegador para erros
5. **Use React DevTools** para debug de componentes

## 🆘 Ajuda

```bash
# Ajuda do npm
npm help

# Ajuda do Vite
npx vite --help

# Versões
npm --version
node --version
```

---

**Comandos organizados para facilitar seu desenvolvimento! 🚀**
