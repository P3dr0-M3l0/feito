# Feito

> Um quadro Kanban colaborativo em tempo real para organização de tarefas em equipe, desenvolvido para a disciplina de Programação Orientada a Objetos (UnB, 3º Semestre).

O **Feito** é uma aplicação web full stack construída sobre o framework BMVC (Bottle Powered). O projeto permite que usuários criem quadros, organizem tarefas em colunas ("A Fazer", "Em Andamento" e "Concluído"), colaborem com outros membros e acompanhem atualizações em tempo real via WebSockets.

---

## 🚀 Status do Projeto

⚠️ **Em Desenvolvimento**
- [x] **Nível 1:** Landing Page estática com CSS e JS interativo (Mini Kanban funcional client-side)
- [ ] **Nível 2:** CRUD completo de Tarefas (Task) persistido em JSON
- [ ] **Nível 3:** Controle de Acesso (Cadastro, Login e quadros com Donos e Membros)
- [ ] **Nível 4:** Comunicação em tempo real via WebSocket

---

## 🛠️ Tecnologias Utilizadas

- **Backend:** [Python](https://www.python.org/) + [Bottle Microframework](https://bottlepy.org/)
- **Persistência:** JSON (padrão *DataRecord* da arquitetura BMVC)
- **Frontend:** HTML5, CSS3, JavaScript puro (ES6+) e [Tailwind CSS](https://tailwindcss.com/)
- **Real-Time:** WebSockets (via `bottle-websocket` e `gevent` / `eventlet`)
- **Containers:** [Docker](https://www.docker.com/)

---

## 💻 Como Executar o Projeto

Você pode rodar a aplicação localmente de duas formas: utilizando Python nativo ou através de containers Docker.

### Pré-requisitos
- Python 3.10 ou superior instalados; ou
- Docker instalado na sua máquina.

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

3. Instale as bibliotecas necessárias:
   ```bash
   pip install -r requirements.txt
   ```

4. Execute o arquivo de rotas principal:
   ```bash
   python route.py
   ```

5. Acesse o projeto no seu navegador em:
   [http://localhost:8080/home](http://localhost:8080/home)

### Opção 2: Execução com Docker

Se preferir rodar dentro de um container isolado:

1. Construa a imagem Docker do projeto:
   ```bash
   docker build -t bmetimg .
   ```

2. Execute o container mapeando a porta 8080 e os arquivos locais (assim, qualquer alteração no código é refletida em tempo real):
   ```bash
   docker run --name bmetaap -p 8080:8080 -v $(pwd):/bmeta bmetimg
   ```

3. Acesse a aplicação em:
   [http://localhost:8080/home](http://localhost:8080/home)

---

## 👥 Autor

* **Pedro Oliveira Melo** - *Estudante de Engenharia de Software na Universidade de Brasília (UnB)* - [P3dr0-M3l0](https://github.com/P3dr0-M3l0)

---

## 📄 Licença

Este projeto é disponibilizado publicamente de forma exclusiva para fins de visualização acadêmica e avaliação de portfólio. Consulte o arquivo [LICENSE.md](file:///home/pedro/Projetos/bmvc_project/LICENSE.md) para mais detalhes.
