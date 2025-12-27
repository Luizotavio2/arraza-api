# 🚗 Cars API - Docs
---

## 📚 Documentação OpenAPI

A API possui documentação interativa usando Swagger/OpenAPI. Após iniciar o servidor, acesse:

**http://localhost:3001/api-docs**

Na documentação você pode:
- Ver todos os endpoints disponíveis
- Testar requisições diretamente no navegador
- Ver exemplos de requisições e respostas
- Entender os esquemas de dados e validações
- Autenticar usando JWT Bearer Token

---

## 🔐 Autenticação

A API usa JWT (JSON Web Tokens) para autenticação. Para acessar rotas protegidas, você precisa:

1. **Registrar** um usuário ou **fazer login**
2. Obter o **token JWT** da resposta
3. Incluir o token no header `Authorization: Bearer <token>`

### Roles (Papéis)

- **CLIENTE**: Usuário padrão, pode apenas visualizar carros
- **VENDEDOR**: Pode criar, atualizar e deletar carros
- **ADMIN**: Acesso total, incluindo listar todos os usuários

---

## 📍 Endpoints

### 🔑 Autenticação

#### 1. Registrar Usuário

**POST** `/auth/register`

#### Body
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "password123",
  "role": "CLIENTE"
}
```

#### Campos
| Campo | Tipo | Obrigatório | Validação |
|-------|------|-------------|-----------|
| `email` | string | Sim | Email válido |
| `name` | string | Sim | 3-20 caracteres |
| `password` | string | Sim | 8-20 caracteres |
| `role` | string | Não | "VENDEDOR", "ADMIN" ou "CLIENTE" (padrão: "CLIENTE") |

#### Resposta (201 Created)
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "role": "CLIENTE",
  "createdAt": "2024-12-05T10:30:00.000Z",
  "updatedAt": "2024-12-05T10:30:00.000Z"
}
```

---

#### 2. Login

**POST** `/auth/login`

#### Body
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Resposta (200 OK)
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "email": "user@example.com",
    "name": "John Doe",
    "role": "CLIENTE"
  }
}
```

#### Erro (401)
```json
{
  "error": "Email ou senha inválidos"
}
```

---

### 👤 Usuários

#### 3. Obter Usuário Atual

**GET** `/users/me`

**🔒 Requer autenticação**

#### Headers
```
Authorization: Bearer <token>
```

#### Resposta (200 OK)
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "role": "CLIENTE",
  "createdAt": "2024-12-05T10:30:00.000Z",
  "updatedAt": "2024-12-05T10:30:00.000Z"
}
```

---

#### 4. Atualizar Usuário Atual

**PUT** `/users/me`

**🔒 Requer autenticação**

#### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

#### Body
```json
{
  "name": "Jane Doe",
  "role": "VENDEDOR"
}
```

**⚠️ Nota**: Apenas administradores podem alterar o `role`.

#### Resposta (200 OK)
```json
{
  "email": "user@example.com",
  "name": "Jane Doe",
  "role": "VENDEDOR",
  "createdAt": "2024-12-05T10:30:00.000Z",
  "updatedAt": "2024-12-05T11:00:00.000Z"
}
```

#### Erro (403)
```json
{
  "error": "Apenas administradores podem alterar roles"
}
```

---

#### 5. Deletar Usuário Atual

**DELETE** `/users/me`

**🔒 Requer autenticação**

#### Headers
```
Authorization: Bearer <token>
```

#### Resposta (204 No Content)
Sem corpo de resposta.

---

#### 6. Listar Todos os Usuários

**GET** `/users`

**🔒 Requer autenticação (Admin apenas)**

#### Headers
```
Authorization: Bearer <token>
```

#### Query Parameters
- `page` (number, opcional) - Número da página (padrão: 1)
- `limit` (number, opcional) - Itens por página (padrão: 10)

#### Exemplo
```
GET /users?page=1&limit=10
```

#### Resposta (200 OK)
```json
{
  "data": [
    {
      "email": "user@example.com",
      "name": "John Doe",
      "role": "CLIENTE",
      "createdAt": "2024-12-05T10:30:00.000Z",
      "updatedAt": "2024-12-05T10:30:00.000Z"
    }
  ],
  "total": 50,
  "page": 1,
  "limit": 10
}
```

#### Erro (403)
```json
{
  "error": "Acesso negado"
}
```

---

### 🚗 Carros

#### 7. Listar Carros (com paginação)

**GET** `/cars`

#### Query Parameters
- `page` (number, opcional) - Número da página (padrão: 1)
- `limit` (number, opcional) - Itens por página (padrão: 10)

#### Exemplo
```
GET /cars?page=1&limit=10
```

#### Resposta (200 OK)
```json
{
  "data": [
    {
      "placa": "ABC1234",
      "marca": "Toyota",
      "modelo": "Corolla",
      "ano": 2024,
      "cambio": "Automático",
      "cor": "Branco",
      "preco": 120000,
      "postadoEm": "2024-12-05T10:30:00.000Z"
    }
  ],
  "total": 50,
  "page": 1,
  "limit": 10
}
```

---

#### 8. Buscar Carro por Placa

**GET** `/cars/:placa`

#### Exemplo
```
GET /cars/ABC1234
```

#### Resposta (200 OK)
```json
{
  "placa": "ABC1234",
  "marca": "Toyota",
  "modelo": "Corolla",
  "ano": 2024,
  "cambio": "Automático",
  "cor": "Branco",
  "preco": 120000,
  "postadoEm": "2024-12-05T10:30:00.000Z"
}
```

#### Erro (404)
```json
{
  "error": "Carro não encontrado"
}
```

---

#### 9. Criar Carro

**POST** `/cars`

**🔒 Requer autenticação (Vendedor ou Admin)**

#### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

#### Body
```json
{
  "placa": "ABC1234",
  "marca": "Toyota",
  "modelo": "Corolla",
  "ano": 2024,
  "cambio": "Automático",
  "cor": "Branco",
  "preco": 120000
}
```

#### Campos Obrigatórios
| Campo | Tipo | Validação |
|-------|------|-----------|
| `placa` | string | 7 caracteres (formato: ABC1234 ou ABC1D23) |
| `marca` | string | 3-20 caracteres |
| `modelo` | string | 3-20 caracteres |
| `ano` | number | 1900 até ano atual |
| `cambio` | string | "Manual" ou "Automático" |
| `cor` | string | 3-20 caracteres |
| `preco` | number | >= 0 |

#### Resposta (201 Created)
```json
{
  "placa": "ABC1234",
  "marca": "Toyota",
  "modelo": "Corolla",
  "ano": 2024,
  "cambio": "Automático",
  "cor": "Branco",
  "preco": 120000,
  "postadoEm": "2024-12-05T10:30:00.000Z"
}
```

#### Erro (400) - Validação
```json
{
  "error": "Dados inválidos",
  "details": [
    {
      "field": "placa",
      "message": "A placa deve ser no formato LLLNNNN ou LLLNLNN"
    }
  ]
}
```

#### Erro (409) - Placa duplicada
```json
{
  "error": "Já existe um registro com esses dados"
}
```

---

#### 10. Atualizar Carro

**PUT** `/cars/:placa`

**🔒 Requer autenticação (Vendedor ou Admin)**

#### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

#### Body
```json
{
  "placa": "ABC1234",
  "marca": "Toyota",
  "modelo": "Corolla Cross",
  "ano": 2024,
  "cambio": "Automático",
  "cor": "Preto",
  "preco": 150000
}
```

#### Resposta (200 OK)
```json
{
  "placa": "ABC1234",
  "marca": "Toyota",
  "modelo": "Corolla Cross",
  "ano": 2024,
  "cambio": "Automático",
  "cor": "Preto",
  "preco": 150000,
  "postadoEm": "2024-12-05T10:30:00.000Z"
}
```

#### Erro (404)
```json
{
  "error": "Registro não encontrado"
}
```

---

#### 11. Deletar Carro

**DELETE** `/cars/:placa`

**🔒 Requer autenticação (Vendedor ou Admin)**

#### Headers
```
Authorization: Bearer <token>
```

#### Exemplo
```
DELETE /cars/ABC1234
```

#### Resposta (204 No Content)
Sem corpo de resposta.

#### Erro (404)
```json
{
  "error": "Registro não encontrado"
}
```

---

## 📊 Códigos de Status

| Código | Significado |
|--------|-------------|
| 200 | Sucesso (GET, PUT) |
| 201 | Criado com sucesso (POST) |
| 204 | Deletado com sucesso (DELETE) |
| 400 | Dados inválidos |
| 401 | Não autenticado (token inválido ou ausente) |
| 403 | Acesso negado (sem permissão) |
| 404 | Não encontrado |
| 409 | Conflito (email ou placa duplicada) |
| 500 | Erro interno do servidor |

---

## 💡 Exemplo de Uso (JavaScript)

```javascript
// 1. Registrar usuário
const registerResponse = await fetch('/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    name: 'John Doe',
    password: 'password123',
    role: 'VENDEDOR'
  })
});

// 2. Fazer login
const loginResponse = await fetch('/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'password123'
  })
});

const { token } = await loginResponse.json();

// 3. Listar carros (público)
const carsResponse = await fetch('/cars?page=1&limit=10');
const { data, total, page, limit } = await carsResponse.json();

// 4. Criar carro (requer autenticação de vendedor)
const newCar = await fetch('/cars', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    placa: 'ABC1234',
    marca: 'Toyota',
    modelo: 'Corolla',
    ano: 2024,
    cambio: 'Automático',
    cor: 'Branco',
    preco: 120000
  })
});

// 5. Buscar carro (público)
const car = await fetch('/cars/ABC1234');
const carData = await car.json();

// 6. Atualizar carro (requer autenticação de vendedor)
const updated = await fetch('/cars/ABC1234', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    placa: 'ABC1234',
    marca: 'Toyota',
    modelo: 'Corolla Cross',
    ano: 2024,
    cambio: 'Automático',
    cor: 'Preto',
    preco: 150000
  })
});

// 7. Deletar carro (requer autenticação de vendedor)
await fetch('/cars/ABC1234', {
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

// 8. Obter usuário atual (requer autenticação)
const userResponse = await fetch('/users/me', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
const user = await userResponse.json();
```

---

## ⚠️ Validações Importantes

### Carros
- **Placa**: Formato brasileiro (ABC1234 ou ABC1D23), automaticamente convertida para maiúsculas
- **Câmbio**: Apenas `"Manual"` ou `"Automático"` (com acento)
- **Ano**: Entre 1900 e o ano atual
- **Preço**: Não pode ser negativo

### Usuários
- **Email**: Deve ser um email válido e único
- **Nome**: Entre 3 e 20 caracteres
- **Senha**: Entre 8 e 20 caracteres (criptografada no banco)
- **Role**: Apenas `"VENDEDOR"`, `"ADMIN"` ou `"CLIENTE"` (padrão: `"CLIENTE"`)

---

## 🐛 Tratamento de Erros

Todos os erros retornam JSON no formato:
```json
{
  "error": "Mensagem de erro"
}
```

Para erros de validação, inclui também:
```json
{
  "error": "Dados inválidos",
  "details": [
    {
      "field": "campo",
      "message": "mensagem específica"
    }
  ]
}
```

### Erros Comuns

- **401 Unauthorized**: Token JWT inválido, expirado ou ausente
- **403 Forbidden**: Usuário não tem permissão para acessar o recurso
- **404 Not Found**: Recurso não encontrado (carro, usuário, etc.)
- **409 Conflict**: Email ou placa já cadastrados
- **400 Bad Request**: Dados inválidos ou formato JSON incorreto

---

## 🚀 Como Começar

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure o arquivo `.env`:**
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
   JWT_SECRET="sua-chave-secreta-aqui"
   PORT=3001
   ```

3. **Execute as migrações do banco:**
   ```bash
   npx prisma migrate deploy
   ```

4. **Inicie o servidor:**
   ```bash
   npm run dev
   ```

5. **Acesse a documentação:**
   ```
   http://localhost:3001/api-docs
   ```

