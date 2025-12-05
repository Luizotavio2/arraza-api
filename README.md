# 🚗 Cars API - Docs
---

## 📍 Endpoints

### 1. Listar Carros (com paginação)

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

### 2. Buscar Carro por Placa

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

### 3. Criar Carro

**POST** `/cars`

#### Headers
```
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

### 4. Atualizar Carro

**PUT** `/cars/:placa`

#### Headers
```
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

### 5. Deletar Carro

**DELETE** `/cars/:placa`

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
| 404 | Não encontrado |
| 409 | Conflito (placa duplicada) |
| 500 | Erro interno do servidor |

---

## 💡 Exemplo de Uso (JavaScript)

```javascript
// Listar carros
const response = await fetch('/cars?page=1&limit=10');
const { data, total, page, limit } = await response.json();

// Criar carro
const newCar = await fetch('/cars', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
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

// Buscar carro
const car = await fetch('/cars/ABC1234');
const carData = await car.json();

// Atualizar carro
const updated = await fetch('/cars/ABC1234', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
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

// Deletar carro
await fetch('/cars/ABC1234', {
  method: 'DELETE'
});
```

---

## ⚠️ Validações Importantes

- **Placa**: Formato brasileiro (ABC1234 ou ABC1D23), automaticamente convertida para maiúsculas
- **Câmbio**: Apenas `"Manual"` ou `"Automático"` (com acento)
- **Ano**: Entre 1900 e o ano atual
- **Preço**: Não pode ser negativo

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

