# Portfólio Escolar

Aplicação web desenvolvida como projeto escolar do curso de Informática, com o objetivo de registrar, organizar e compartilhar os aprendizados, as experiências, os projetos e as atividades desenvolvidas durante o ano letivo.

O projeto possui uma interface inspirada nos blogs dos anos 2000 e permite organizar publicações por seções, bimestres e áreas do conhecimento.

## 1. Acesso ao projeto

**Site publicado:** https://guilhermeassuncao-github-io-ygaa.vercel.app/

**Repositório GitHub:**  
https://github.com/O-Gui-Up/guilhermeassuncao.github.io

**Back-end publicado:**  
https://guilhermeassuncao-github-io.vercel.app

Formas de acesso:

A aplicação pode ser utilizada de duas maneiras:

Pelo site publicado: basta acessar o endereço público do portfólio pelo navegador, sem necessidade de instalação.

Localmente: é possível baixar o código-fonte disponível no GitHub, instalar as dependências e executar o front-end no próprio computador, seguindo as instruções deste documento.

Na execução local, o front-end utiliza o back-end já hospedado na Vercel, sem necessidade de configurar ou acessar o projeto Supabase.

Para gerenciar publicações e fotografias, é necessário entrar com a conta previamente autorizada.

## 2. Funcionalidades

- Visualização das seis seções do portfólio.
- Organização de conteúdos anuais e bimestrais.
- Classificação por área do conhecimento.
- Seleção de matérias específicas da área de Informática.
- Login com conta autorizada.
- Criação, edição e exclusão de publicações.
- Envio, exibição e exclusão de fotografias.
- Armazenamento persistente de textos e imagens.

## 3. Seções do portfólio

1. Reflexão Crítica.
2. Conexões Interdisciplinares.
3. Aprendizados da Escola para a Vida.
4. Fundamentos Teóricos.
5. Participação em Sala de Aula.
6. Projetos e Trabalhos Desenvolvidos.

## 4. Tecnologias utilizadas

**Front-end**
- React
- Vite
- JavaScript
- CSS

**Back-end**
- Node.js
- Express
- Supabase Auth
- Supabase Database
- Supabase Storage

**Hospedagem e versionamento**
- Vercel
- Git
- GitHub

## 5. Estrutura do projeto

```text
portfolio/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── gifs/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## 6. Requisitos para instalação

Para executar o front-end localmente, são necessários:

- Node.js e npm.
- Git.
- Acesso à internet.

**Não é necessário instalar ou configurar o back-end localmente, nem possuir acesso ao projeto Supabase.**

O front-end executado localmente utilizará o back-end já publicado na Vercel.

## 7. Como obter o projeto

Clone o repositório:

```bash
git clone https://github.com/O-Gui-Up/guilhermeassuncao.github.io.git
```

Entre na pasta do projeto:

```bash
cd guilhermeassuncao.github.io
```

## 8. Instalação e execução do front-end

Entre na pasta do front-end:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo chamado `.env.local` dentro da pasta `frontend` e adicione:

```env
VITE_API_URL=https://guilhermeassuncao-github-io.vercel.app
```

Essa variável configura o endereço do back-end publicado, responsável por processar as requisições da aplicação.

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

O Vite apresentará o endereço local da aplicação no terminal, normalmente:

```text
http://localhost:5173
```

Acesse esse endereço pelo navegador para utilizar o portfólio.

**Importante:** o arquivo `.env.local` é utilizado na configuração local e não deve ser enviado ao GitHub.

## 9. Back-end e banco de dados

O back-end da aplicação está hospedado na Vercel e integrado aos serviços do Supabase:

- Supabase Auth: autenticação dos usuários.
- Supabase Database: armazenamento dos conteúdos.
- Supabase Storage: armazenamento das fotografias.

Quando o front-end é executado localmente, as requisições são encaminhadas ao back-end publicado.

Dessa forma, não é necessário instalar o back-end, configurar variáveis privadas ou acessar o painel do Supabase para executar e avaliar a aplicação.

## 10. Principais rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/status` | Verificar o funcionamento da API |
| POST | `/api/auth/login` | Realizar login |
| POST | `/api/auth/logout` | Encerrar sessão |
| GET | `/api/portfolio/conteudo` | Listar conteúdos |
| POST | `/api/portfolio/conteudo` | Criar conteúdo |
| GET | `/api/portfolio/conteudo/:id` | Consultar conteúdo |
| PUT | `/api/portfolio/conteudo/:id` | Atualizar conteúdo |
| DELETE | `/api/portfolio/conteudo/:id` | Excluir conteúdo |
| GET | `/api/portfolio/conteudo/:id/imagens` | Listar imagens |
| POST | `/api/portfolio/conteudo/:id/imagens` | Enviar imagem |
| DELETE | `/api/portfolio/conteudo/:id/imagens/:idImagem` | Excluir imagem |

## 11. Orientações para avaliação

Para avaliar a aplicação publicada:

1. Acesse o endereço público informado na seção 1.
2. Clique em "Entrar".
3. Utilize as credenciais fornecidas separadamente pelo desenvolvedor.
4. Navegue pelas seis seções.
5. Verifique as publicações e fotografias.
6. Teste as funcionalidades de gerenciamento, se necessário.

Para executar o projeto localmente, siga as instruções da seção 8.

O sistema possui uma única conta autorizada e não oferece cadastro público de usuários.

As credenciais de avaliação são fornecidas separadamente e não fazem parte do repositório público.

## 12. Testes realizados

Durante o desenvolvimento, foram realizados testes de:

- Acesso à página inicial.
- Autenticação da conta autorizada.
- Criação, edição e exclusão de publicações.
- Persistência dos conteúdos após atualização da página.
- Envio, exibição e exclusão de fotografias.
- Persistência das fotografias após atualização da página.
- Exibição correta de caracteres acentuados.
- Compilação do front-end para produção.

A compilação foi validada com:

```bash
npm run build
```

O processo foi concluído com sucesso utilizando o Vite.

## 13. Considerações finais

O Portfólio Escolar integra conhecimentos de desenvolvimento de interfaces, programação back-end, criação de APIs, autenticação, banco de dados e armazenamento de imagens.

A aplicação foi publicada na Vercel e seu código-fonte está disponível no GitHub.

---

**Desenvolvedor:** Guilherme Assunção dos Santos  
**Turma:** 3º Ano D  
**Curso:** Informática  
**Projeto:** Portfólio Escolar