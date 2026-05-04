# Morada Lunar - Frontend

Um e-commerce de artesanato e produtos artísticos desenvolvido com React.

## 📋 Descrição

O Morada Lunar é uma plataforma online para venda de produtos artesanais, featuring:
- Catálogo de produtos
- Sistema de carrinho de compras
- Processo de checkout
- Design responsivo

## 🚀 Tecnologias Utilizadas

- **React 19.2.4** - Biblioteca principal
- **React DOM 19.2.4** - Renderização no navegador
- **Create React App** - Setup inicial do projeto

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── ui/          # Componentes reutilizáveis (Typography, ProductCard, Hero, Sections)
│   └── layout/      # Componentes de layout (Header, Footer)
├── pages/           # Páginas da aplicação (Home, Cart, Checkout)
├── assets/          # Imagens e recursos estáticos
├── styles/          # Estilos globais
└── App.js           # Componente principal com roteamento
```

## 🛠️ Scripts Disponíveis

No diretório do projeto, você pode executar:

### `npm start`

Inicia a aplicação em modo de desenvolvimento.\
Abra [http://localhost:3000](http://localhost:3000) para visualizar no navegador.

A página recarregará automaticamente quando você fizer alterações.\
Erros de lint serão exibidos no console.

### `npm test`

Inicia o executor de testes em modo watch interativo.\
Veja a documentação sobre [execução de testes](https://facebook.github.io/create-react-app/docs/running-tests) para mais informações.

### `npm run build`

Cria a versão de produção na pasta `build`.\
Faz o bundle correto do React em modo de produção e otimiza o build para melhor performance.

O build é minificado e os nomes dos arquivos incluem hashes.\
Sua aplicação está pronta para deploy!

Veja a seção sobre [deployment](https://facebook.github.io/create-react-app/docs/deployment) para mais informações.

### `npm run eject`

**⚠️ Atenção: esta operação é irreversível! Uma vez que você executa `eject`, não pode voltar atrás!**

Se você não estiver satisfeito com as ferramentas de build e configurações, pode executar `eject` a qualquer momento. Este comando removerá a dependência de build única do projeto.

## 🧭 Navegação

A aplicação utiliza um sistema de roteamento simples implementado no componente `App.js`:
- `/` - Página inicial (MoradaLunarPage)
- `/cart` - Carrinho de compras (CartPage)
- `/checkout` - Finalização de compra (CheckoutPage)

## 🛒 Funcionalidades

### Carrinho de Compras
- Adicionar produtos ao carrinho
- Visualizar itens no carrinho
- Calcular total da compra
- Persistência no localStorage

### Checkout
- Formulário de dados do cliente
- Validação de campos
- Processo de finalização da compra

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd artes-front
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie a aplicação:
```bash
npm start
```

## 🔧 Desenvolvimento

### Adicionando Novos Componentes

1. Componentes de UI devem ser adicionados em `src/components/ui/`
2. Componentes de layout devem ser adicionados em `src/components/layout/`
3. Atualize os arquivos `index.js` correspondentes para exportar os novos componentes

### Estilos

- Estilos globais estão em `src/styles/globals.css`
- Estilos específicos de componentes devem seguir o padrão `ComponentName.css`

## 📝 Notas

- O projeto foi reestruturado para remover o padrão Atomic Design em favor de uma estrutura mais simples
- Componentes são exportados através de arquivos `index.js` para facilitar imports
- O roteamento é implementado nativamente sem bibliotecas externas
