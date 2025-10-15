# 🚀 GUIA COMPLETO - INSTALAÇÃO DO NODE.JS E EXECUÇÃO DO PROJETO

## ❌ PROBLEMA IDENTIFICADO
O erro `'npm' não é reconhecido` indica que o **Node.js** não está instalado no seu sistema.

## 📥 SOLUÇÃO: INSTALAR NODE.JS

### Passo 1: Baixar Node.js
1. **Acesse:** https://nodejs.org/
2. **Baixe a versão LTS** (Long Term Support) - recomendada
3. **Execute o arquivo `.msi`** baixado
4. **Siga o assistente de instalação** (aceite os termos e clique "Next")

### Passo 2: Verificar Instalação
Após instalar, **feche e abra um novo terminal** e execute:

```bash
node --version
npm --version
```

Deve aparecer algo como:
```
v18.17.0
9.6.7
```

## 🎯 EXECUTAR O PROJETO PORTFÓLIO

### Após instalar o Node.js:

1. **Navegue para a pasta do projeto:**
   ```bash
   cd C:\Users\Loewe\Downloads\portfolio-react
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute o projeto:**
   ```bash
   npm run dev
   ```

4. **Abra no navegador:**
   ```
   http://localhost:5173
   ```

## 🔧 ALTERNATIVA: USAR YARN (se preferir)

Se preferir usar Yarn em vez de npm:

1. **Instale Yarn globalmente:**
   ```bash
   npm install -g yarn
   ```

2. **Use Yarn para instalar dependências:**
   ```bash
   yarn install
   yarn dev
   ```

## ⚠️ PROBLEMAS COMUNS E SOLUÇÕES

### Problema: "npm não é reconhecido" após instalar Node.js
**Solução:** 
- Feche todos os terminais
- Abra um novo terminal
- Ou reinicie o computador

### Problema: Erro de permissão
**Solução:**
- Execute o terminal como Administrador
- Ou use `npx` em vez de comandos globais

### Problema: Versão muito antiga do Node.js
**Solução:**
- Baixe a versão mais recente LTS do site oficial
- Desinstale a versão antiga primeiro

## 📋 COMANDOS ÚTEIS

```bash
# Verificar versões
node --version
npm --version

# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Criar build de produção
npm run build

# Verificar problemas no código
npm run lint
```

## 🎉 RESULTADO ESPERADO

Após seguir os passos, você deve ver:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

E o portfólio deve abrir automaticamente no navegador!

---
**Precisa de ajuda?** Me avise se encontrar algum problema! 🤝

