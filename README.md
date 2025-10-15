# Portfolio React + Tailwind CSS

Um portfólio moderno e responsivo construído com React e Tailwind CSS, inspirado no estilo Adobe Portfolio.

## 🚀 Como executar o projeto

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. **Navegue até a pasta do projeto:**
   ```bash
   cd portfolio-react
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute o projeto em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Abra seu navegador em:**
   ```
   http://localhost:5173
   ```

### Scripts disponíveis

- `npm run dev` - Executa o projeto em modo de desenvolvimento
- `npm run build` - Cria uma versão de produção
- `npm run preview` - Visualiza a versão de produção
- `npm run lint` - Executa o linter para verificar o código

## 📁 Estrutura do projeto

```
portfolio-react/
├── public/                 # Arquivos estáticos
├── src/
│   ├── components/        # Componentes React
│   │   └── Portfolio.jsx  # Componente principal do portfólio
│   ├── App.jsx           # Componente raiz da aplicação
│   ├── main.jsx          # Ponto de entrada da aplicação
│   └── index.css         # Estilos globais e Tailwind CSS
├── index.html            # Template HTML
├── package.json          # Dependências e scripts
├── tailwind.config.js    # Configuração do Tailwind CSS
├── postcss.config.js     # Configuração do PostCSS
└── vite.config.js        # Configuração do Vite
```

## 🎨 Personalização

### Alterando informações pessoais

Edite o arquivo `src/components/Portfolio.jsx` e substitua:

- **Nome:** Substitua "SeuNome" e "Seu Nome" pelos seus dados
- **Descrição:** Atualize a descrição profissional
- **Projetos:** Modifique o array `projectsData` com seus projetos
- **Contato:** Atualize email, telefone e localização
- **Redes sociais:** Adicione seus links do Behance, Dribbble, LinkedIn

### Alterando imagens

Substitua as URLs das imagens placeholder pelas suas próprias imagens:

- Imagem do hero (linha ~124)
- Foto profissional (linha ~182)
- Imagens dos projetos no array `projectsData`

### Cores e estilo

O projeto usa Tailwind CSS. Para alterar cores:

1. Edite `tailwind.config.js` para adicionar cores customizadas
2. Ou substitua as classes de cor diretamente no componente

## 🛠️ Tecnologias utilizadas

- **React 18** - Biblioteca para interfaces de usuário
- **Vite** - Build tool e servidor de desenvolvimento
- **Tailwind CSS** - Framework CSS utilitário
- **PostCSS** - Processador CSS
- **ESLint** - Linter para JavaScript/React

## 📱 Recursos

- ✅ Design responsivo
- ✅ Galeria de projetos com filtro
- ✅ Modal para visualizar projetos
- ✅ Seção sobre
- ✅ Formulário de contato
- ✅ Navegação suave
- ✅ Design moderno e limpo

## 🚀 Deploy

Para fazer deploy do projeto:

1. **Build de produção:**
   ```bash
   npm run build
   ```

2. **Os arquivos estarão na pasta `dist/`**

3. **Faça upload da pasta `dist/` para seu servidor de hospedagem**

### Opções de hospedagem gratuita:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

