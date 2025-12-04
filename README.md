# Documentação da API PhysioApp

Este projeto contém a documentação para a API da PhysioApp. Foi construído com Pug e SASS para gerar um site HTML fácil de manter.

## Pré-requisitos

Para compilar e visualizar este projeto localmente, você precisará do [Node.js](https://nodejs.org/) (que inclui o npm) instalado em sua máquina.

Se você estiver no macOS, pode instalá-lo facilmente com o [Homebrew](https://brew.sh/):

```bash
brew install node
```

## Instalação

1.  Clone este repositório para a sua máquina local.
2.  Navegue até o diretório do projeto e instale as dependências de desenvolvimento:

```bash
npm install
```

## Executando o Projeto

Existem dois scripts principais para gerenciar o projeto:

1.  **Para Compilar (Build)**: Para gerar uma versão de produção dos arquivos, execute:

    ```bash
    npm run build
    ```

    Este comando irá limpar o diretório `dist/` e compilar os arquivos Pug, SASS e JavaScript, colocando-os em `dist/`. Você pode então abrir o arquivo `dist/index.html` no seu navegador para ver a documentação.

2.  **Para Desenvolver (Watch)**: Para desenvolver em tempo real com recarga automática, execute:

    ```bash
    npm run watch
    ```

    Este comando irá observar as alterações nos diretórios `src/views/` e `src/scss/`. Qualquer alteração irá disparar uma recompilação automática dos arquivos no diretório `dist/`.

## Desenvolvimento

A estrutura de arquivos é organizada para ser modular e escalável:

-   **`src/views/`**: Contém os arquivos Pug.
    -   `layouts/`: Estruturas principais da página.
    -   `pages/`: Pontos de entrada de cada página (ex: `index.pug`).
    -   `sections/`: Seções de conteúdo da documentação.
    -   `components/`: Componentes reutilizáveis, como mixins.
-   **`src/scss/`**: Contém os arquivos SASS para estilização.
-   **`src/js/`**: Contém os arquivos JavaScript.

---

## Adicionando Novas Especificações de API

A documentação foi projetada para ser facilmente extensível. Para adicionar uma nova seção de endpoints (por exemplo, "Exames"), siga estes três passos:

### Passo 1: Criar o Arquivo da Nova Seção

Crie um novo arquivo `.pug` dentro de `src/views/sections/`. Por exemplo, `exames_sections.pug`.

Neste arquivo, use o mixin `endpoint` (definido em `src/views/components/mixins.pug`) para documentar cada endpoint. O mixin padroniza a aparência da documentação.

**Exemplo: `src/views/sections/exames_sections.pug`**

```pug
include ../components/mixins.pug

section#exames
  h2 Exames
  h3 Enviar um novo Exame
  +endpoint('POST', '/exames', 'ROLE_PHYSIO', 'Realiza o upload de um novo arquivo de exame para um paciente.')
    | {
    |   "patientId": "pac_123",
    |   "examName": "Raio-X do Joelho Direito",
    |   "fileUrl": "https://cdn.physioapp.com/exames/raio-x-joelho.pdf"
    | }

  h3 Listar Exames de um Paciente
  +endpoint('GET', '/exames?patientId=pac_123', 'ROLE_PHYSIO', 'Lista todos os exames associados a um paciente específico.')
```

### Passo 2: Incluir a Nova Seção na Página Principal

Abra `src/views/pages/index.pug` e adicione uma linha para incluir o seu novo arquivo de seção. A ordem das inclusões determina a ordem em que as seções aparecerão na página.

```pug
// src/views/pages/index.pug

extends ../layouts/layout.pug

block content
  include ../sections/content_sections.pug
  include ../sections/api_sections.pug
  include ../sections/api_sections_2.pug
  include ../sections/exames_sections.pug // <-- Adicione aqui
```

### Passo 3: Adicionar o Link de Navegação

Finalmente, para que a nova seção apareça na barra de navegação lateral, adicione uma entrada ao array `navLinks` no arquivo `src/views/layouts/layout.pug`.

```javascript
// src/views/layouts/layout.pug

-
  const navLinks = [
    // ... outros links
    { href: "#exercise-plans", text: "Planos de Exercícios" },
    { href: "#chat", text: "Chat" },
    { href: "#exames", text: "Exames" }, // <-- Adicione aqui
  ]
```

Após salvar os arquivos, o script `npm run watch` irá recompilar tudo automaticamente, e sua nova seção estará visível na documentação.

