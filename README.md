# Projeto Web com Node.js e Express

## 📌 Descrição do Projeto

Este projeto consiste no desenvolvimento de uma aplicação web simples utilizando **Node.js** com o framework **Express**, capaz de servir páginas HTML estáticas.

A aplicação foi desenvolvida como atividade acadêmica da disciplina de Desenvolvimento Web, com o objetivo de compreender o funcionamento básico de um servidor web, organização de arquivos de um projeto e configuração de rotas utilizando Node.js.

---

## 🛠 Tecnologias Utilizadas

Neste projeto foram utilizadas as seguintes tecnologias:

* Node.js
* Express
* HTML5
* CSS3
* Flexbox
* Variáveis de ambiente com arquivo `.env`

---

## 📂 Estrutura do Projeto

O projeto foi organizado de forma a separar o código do servidor, os arquivos estáticos e as páginas da aplicação.

```
app/
│
├── server.js
├── package.json
├── .env
│
├── public/
│   ├── assets/
│   │   ├── css/
│   │   ├── img/
│   │
│   ├── pages/
│       ├── index.html
│       ├── login.html
│       ├── cadastro.html
│       ├── 404.html
```

### Organização das Pastas

**server.js**
Arquivo responsável por iniciar o servidor da aplicação e definir as rotas do sistema.

**public/assets/**
Contém os arquivos estáticos utilizados pela aplicação, como arquivos CSS e imagens.

**public/pages/**
Contém as páginas HTML que são exibidas para o usuário.

---

## ⚙️ Configuração do Servidor

O servidor foi desenvolvido utilizando o framework Express para facilitar a criação de rotas e a disponibilização de arquivos estáticos.

A porta do servidor foi configurada utilizando uma variável de ambiente definida no arquivo `.env`.

Exemplo de configuração:

```
PORT=3000
```

O servidor é iniciado através do arquivo:

```
server.js
```

---

## 🌐 Rotas da Aplicação

As seguintes rotas foram configuradas no servidor:

| Rota        | Página             |
| ----------- | ------------------ |
| `/`         | Página inicial     |
| `/login`    | Página de login    |
| `/cadastro` | Página de cadastro |

Caso o usuário tente acessar uma rota que não exista, o servidor redireciona automaticamente para a página **404**.

---

## 📄 Páginas Desenvolvidas

A aplicação possui as seguintes páginas:

* **Página Inicial (index.html)**
  Página principal do site.

* **Página de Login (login.html)**
  Interface para autenticação do usuário.

* **Página de Cadastro (cadastro.html)**
  Interface para cadastro de novos usuários.

* **Página de Erro (404.html)**
  Página exibida quando o usuário acessa uma rota inexistente.

Todas as páginas foram estilizadas utilizando **CSS** e organizadas com **Flexbox** para estruturar o layout.

---

## 🚀 Deploy da Aplicação

A aplicação foi publicada em um serviço de hospedagem em nuvem para permitir acesso público ao projeto.

Plataformas possíveis de deploy:

* Render
* Outros serviços equivalentes de hospedagem Node.js

Link da aplicação em funcionamento:

```
[https://projeto-web-com-node-js-e-express.onrender.com/]
```

---

## 🎓 Objetivo da Atividade

O objetivo desta atividade foi aplicar conceitos fundamentais de desenvolvimento web, incluindo:

* criação de servidores com Node.js
* utilização do framework Express
* organização de estrutura de projetos
* configuração de rotas
* utilização de arquivos estáticos
* publicação de aplicações na nuvem

---

## 👨‍💻 Jaqueline Medeiros

Projeto desenvolvido para fins acadêmicos no curso de **Desenvolvimento de Software Multiplataforma**.
