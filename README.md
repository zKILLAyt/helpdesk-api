<div align="center">

# HelpDesk API

**Autenticação e gerenciamento de usuários**

Node.js · Express · MySQL · JWT

[![Saturno](https://img.shields.io/badge/SATURNO-Portfolio-74569B?style=flat-square)](https://gustavogomes.dev.br)

</div>

---

API REST para um sistema de HelpDesk, desenvolvida com Node.js, Express e
MySQL. O projeto possui cadastro de usuarios, login com JWT e uma rota
protegida para consultar os dados do usuario autenticado.

## Funcionalidades

- Cadastro de usuarios com senha criptografada
- Validacao de campos obrigatorios
- Tratamento de email duplicado
- Login com email e senha
- Geracao de token JWT com validade de 8 horas
- Middleware de autenticacao com Bearer Token
- Consulta do perfil do usuario autenticado
- Conexao com MySQL utilizando pool de conexoes

## Tecnologias

- Node.js
- Express
- MySQL
- mysql2
- JSON Web Token
- bcryptjs
- dotenv
- CORS
- Nodemon

## Estrutura do projeto

```text
src/
|-- controllers/
|   `-- userController.js
|-- database/
|   `-- connection.js
|-- middlewares/
|   `-- authMiddleware.js
|-- routes/
|   `-- userRoutes.js
`-- server.js
```

## Como executar

### 1. Clone o repositorio

```bash
git clone https://github.com/zKILLAyt/helpdesk-api
cd helpdesk-api
```

### 2. Instale as dependencias

```bash
npm install
```

### 3. Configure o banco de dados

Crie um banco MySQL e execute:

```sql
CREATE DATABASE helpdesk;

USE helpdesk;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Configure as variaveis de ambiente

Crie um arquivo `.env` na raiz:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=helpdesk
JWT_SECRET=uma_chave_secreta_forte
```

O arquivo `.env` nao deve ser enviado ao GitHub.

### 5. Inicie a API

```bash
npm run dev
```

A API estara disponivel em `http://localhost:3000`.

## Rotas

### Verificar API

```http
GET /
```

### Cadastrar usuario

```http
POST /users
Content-Type: application/json
```

```json
{
  "name": "SeuNome",
  "email": "seuemail@email.com",
  "password": "senha123"
}
```

### Fazer login

```http
POST /login
Content-Type: application/json
```

```json
{
  "email": "seuemail@email.com",
  "password": "senha123"
}
```

Resposta:

```json
{
  "token": "seu_token_jwt",
  "user": {
    "id": 1,
    "name": "Seu Nome",
    "email": "seuemail@email.com"
  }
}
```

### Consultar perfil

```http
GET /me
Authorization: Bearer SEU_TOKEN_JWT
```

## Seguranca

- As senhas sao armazenadas com hash bcrypt.
- O token JWT expira em 8 horas.
- Rotas protegidas exigem o cabecalho `Authorization`.
- Credenciais e segredos ficam fora do repositorio por meio do `.gitignore`.

## Autor

Desenvolvido por Gustavo Gomes.

- GitHub: [zKILLAyt](https://github.com/zKILLAyt)


---

[Perfil do desenvolvedor](https://github.com/zKILLAyt) · [Portfólio](https://gustavogomes.dev.br)
