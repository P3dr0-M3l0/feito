<h1 align='center'>Feito
</h1>
<h3 align='center'>
<i>Kanban Colaborativo em Tempo Real</i>
</h3>

<p align="center">
  <img src="https://img.shields.io/badge/status-conclu%C3%ADdo-success?style=for-the-badge" alt="Status Concluído">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
</p>

> Um quadro Kanban colaborativo em tempo real para organização de tarefas em equipe, desenvolvido para a disciplina de Programação Orientada a Objetos (UnB, 3º Semestre).

O **Feito** é uma aplicação web full-stack construída sobre o padrão de arquitetura BMVC (Bottle Micro framework com arquitetura MVC). O projeto permite que usuários criem quadros, organizem tarefas em colunas e colaborem em tempo real via WebSockets gevent.

---

## 📌 Índice
* [Descrição do Projeto](#-descrição-do-projeto)
* [Status do Projeto](#-status-do-projeto)
* [Funcionalidades Principais](#-funcionalidades-principais)
* [Tecnologias Utilizadas](#-tecnologias-utilizadas)
* [Como Executar o Projeto](#-como-executar-o-projeto)
  * [Pré-requisitos](#pré-requisitos)
  * [Opção 1: Execução Local (Python)](#opção-1-execução-local-python)
  * [Opção 2: Execução com Docker](#opção-2-execução-com-docker)
* [Autores](#-autores)
* [Licença](#-licença)

---

## 📝 Descrição do Projeto

O projeto foi criado para resolver problemas comuns de sincronização em ferramentas de gerenciamento de equipes. No **Feito**, o usuário consegue criar quadros privados com um identificador curto aleatório único gerado pelo sistema. A partir disso, o proprietário do quadro pode convidar outras pessoas informando o nome de usuário (username) delas, possibilitando o trabalho em equipe com proteção total de acesso a nível de rotas e conexões WebSocket.

---

## 🚀 Status do Projeto

<p align="center">
  <b>🏆 Concluído! Todas as etapas de entrega foram finalizadas com sucesso!</b>
</p>

- [x] **Nível 1:** Landing Page estática com CSS e interações locais.
- [x] **Nível 2:** CRUD completo de Tarefas (criação, edição, exclusão e status) persistido no banco de dados JSON estruturado por board.
- [x] **Nível 3:** Controle de acesso e autenticação completa (Cadastro, Login, Sessões via cookies assinados e isolamento de quadros por Dono e Membros).
- [x] **Nível 4:** Sincronização em tempo real via WebSockets para todas as ações do Kanban sem recarga de página.

---

## ✨ Funcionalidades Principais

* **🔒 Autenticação & Cadastro**: Cadastro de usuários com senhas hash seguras e persistência de sessões.
* **📂 Painel de Quadros**: Visualização e criação de novos quadros com nomes customizados. O usuário visualiza apenas os quadros que criou ou para os quais foi convidado.
* **🤝 Compartilhamento de Quadros**: O proprietário de um quadro pode adicionar membros enviando convites pelo nome de usuário. O sistema atualiza a lista de participantes e concede acesso de forma imediata.
* **📋 Kanban Dinâmico**: Criação de tarefas com títulos e descrições, arraste e solte intuitivo de cards e contadores automáticos de tarefas em cada coluna.
* **🎨 Customização de Colunas**: Criação de novas colunas customizadas, renomeação e exclusão de colunas obsoletas.
* **⚡ Atualização em Tempo Real**: Qualquer alteração efetuada por um usuário é refletida instantaneamente nas telas de todas as pessoas conectadas àquele quadro, sem recarregar a página.

---

## 🛠️ Tecnologias Utilizadas

* **Linguagem Principal**: Python 3.12+
* **Framework Web**: Bottle Microframework
* **Servidor Concorrente**: Gevent + GeventWebSocketServer
* **Persistência de Dados**: JSON estruturado por entidade
* **Frontend**: HTML5, CSS3, JavaScript puro e Google Material Symbols

---

## 💻 Como Executar o Projeto

Você pode rodar a aplicação localmente de duas formas: utilizando Python nativo ou através de containers Docker.

### Pré-requisitos
* Python 3.10 ou superior instalados no sistema; ou
* Docker instalado e rodando.

### Opção 1: Execução Local (Python)

1. Clone o repositório para a sua máquina:
   ```bash
   git clone https://github.com/P3dr0-M3l0/feito.git
   cd feito
   ```

2. Crie e ative um ambiente virtual (venv):
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # No Linux/macOS
   # ou
   .venv\Scripts\activate     # No Windows
   ```

3. Instale as dependências necessárias:
   ```bash
   pip install -r requirements.txt
   ```

4. Execute o arquivo de rotas principal (iniciará o servidor Gevent):
   ```bash
   python route.py
   ```

5. Acesse o projeto no seu navegador em:
   [http://localhost:8080/](http://localhost:8080/)

### Opção 2: Execução com Docker

1. Construa a imagem Docker do projeto:
   ```bash
   docker build -t feitoapp .
   ```

2. Execute o container mapeando a porta 8080:
   ```bash
   docker run --name feito_container -p 8080:8080 feitoapp
   ```

3. Acesse a aplicação em:
   [http://localhost:8080/](http://localhost:8080/)

---

## 👥 Autores

Abaixo está o desenvolvedor responsável por este projeto:

| [<img src="https://github.com/P3dr0-M3l0.png" width="115"><br><sub>Pedro Oliveira Melo</sub>](https://github.com/P3dr0-M3l0) |
| :---: |
| Engenharia de Software (UnB) |

---

## 📄 Licença

Este projeto é disponibilizado publicamente para fins de visualização acadêmica e avaliação de portfólio. Consulte o arquivo [LICENSE.md](bmvc_project/LICENSE.md) para mais detalhes.
