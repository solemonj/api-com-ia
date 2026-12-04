# Relatório de Validação de JSON Schema — API de Compra

## Resumo Executivo

- **Funcionalidade Primária:** Compra
- **URL do Servidor:** `http://localhost:3000`
- **Arquivo Swagger:** `swagger.json`
- **Dados no Banco:** Produtos e Usuários
- **Arquivo com Dados de Teste:** `README.md`
- **Data/Hora da Execução (UTC):** `2026-12-04T01:53:08.631Z`
- **Total de Operações Cobertas:** 10
- **Total de Verificações Executadas:** 28
- **Aprovadas (Conformes):** 28
- **Com Erros:** 0

## Quadro Resumo dos Testes Executados

| ID | Operação | Status Esperado | Status Recebido | Resultado | Erros Identificados |
| :---: | :--- | :---: | :---: | :---: | :--- |
| TC-01 | `GET /api/health` | 200 | 200 | ✅ Conforme | Nenhum |
| TC-02 | `POST /api/auth/register` | 201 | 201 | ✅ Conforme | Nenhum |
| TC-03 | `POST /api/auth/register` | 400 | 400 | ✅ Conforme | Nenhum |
| TC-04 | `POST /api/auth/register` | 409 | 409 | ✅ Conforme | Nenhum |
| TC-05 | `POST /api/auth/login` | 200 | 200 | ✅ Conforme | Nenhum |
| TC-06 | `POST /api/auth/login` | 400 | 400 | ✅ Conforme | Nenhum |
| TC-07 | `POST /api/auth/login` | 401 | 401 | ✅ Conforme | Nenhum |
| TC-08 | `GET /api/auth/me` | 200 | 200 | ✅ Conforme | Nenhum |
| TC-09 | `GET /api/auth/me` | 401 | 401 | ✅ Conforme | Nenhum |
| TC-10 | `GET /api/products` | 200 | 200 | ✅ Conforme | Nenhum |
| TC-11 | `POST /api/products` | 201 | 201 | ✅ Conforme | Nenhum |
| TC-12 | `POST /api/products` | 400 | 400 | ✅ Conforme | Nenhum |
| TC-13 | `POST /api/products` | 401 | 401 | ✅ Conforme | Nenhum |
| TC-14 | `POST /api/products` | 409 | 409 | ✅ Conforme | Nenhum |
| TC-15 | `GET /api/products/{id}` | 200 | 200 | ✅ Conforme | Nenhum |
| TC-16 | `GET /api/products/{id}` | 400 | 400 | ✅ Conforme | Nenhum |
| TC-17 | `GET /api/products/{id}` | 404 | 404 | ✅ Conforme | Nenhum |
| TC-18 | `POST /api/purchases` | 201 | 201 | ✅ Conforme | Nenhum |
| TC-19 | `POST /api/purchases` | 400 | 400 | ✅ Conforme | Nenhum |
| TC-20 | `POST /api/purchases` | 401 | 401 | ✅ Conforme | Nenhum |
| TC-21 | `POST /api/purchases` | 404 | 404 | ✅ Conforme | Nenhum |
| TC-22 | `GET /api/purchases` | 200 | 200 | ✅ Conforme | Nenhum |
| TC-23 | `GET /api/purchases` | 401 | 401 | ✅ Conforme | Nenhum |
| TC-24 | `GET /api/purchases/{id}` | 200 | 200 | ✅ Conforme | Nenhum |
| TC-25 | `GET /api/purchases/{id}` | 400 | 400 | ✅ Conforme | Nenhum |
| TC-26 | `GET /api/purchases/{id}` | 401 | 401 | ✅ Conforme | Nenhum |
| TC-27 | `GET /api/purchases/{id}` | 403 | 403 | ✅ Conforme | Nenhum |
| TC-28 | `GET /api/purchases/{id}` | 404 | 404 | ✅ Conforme | Nenhum |

---

## Detalhamento dos Testes por Operação e Variação de Status Code

### TC-01 — `GET /api/health` — Status `200` (API operacional)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/health
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "status": {
      "type": "string"
    },
    "timestamp": {
      "type": "string",
      "format": "date-time"
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `200`):**
```json
{
  "status": "ok",
  "timestamp": "2026-12-04T01:52:20.498Z"
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-02 — `POST /api/auth/register` — Status `201` (Usuário cadastrado com sucesso)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json
```
```json
{
  "name": "Usuario Schema Teste",
  "email": "schema.teste.1796349140430@email.com",
  "password": "Senha@123"
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "message": {
      "type": "string"
    },
    "user": {
      "type": "object",
      "properties": {
        "id": {
          "type": "integer"
        },
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string",
          "format": "email"
        },
        "createdAt": {
          "type": "string",
          "format": "date-time"
        }
      }
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `201`):**
```json
{
  "message": "Usuário cadastrado com sucesso.",
  "user": {
    "id": 4,
    "name": "Usuario Schema Teste",
    "email": "schema.teste.1796349140430@email.com",
    "createdAt": "2026-12-04T01:52:20.588Z"
  }
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-03 — `POST /api/auth/register` — Status `400` (Dados inválidos)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json
```
```json
{
  "name": "A",
  "email": "email-invalido",
  "password": "123"
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `400`):**
```json
{
  "error": "O nome é obrigatório e deve ter pelo menos 2 caracteres."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-04 — `POST /api/auth/register` — Status `409` (E-mail já cadastrado)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json
```
```json
{
  "name": "Ana Silva",
  "email": "ana.silva@email.com",
  "password": "Senha@123"
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `409`):**
```json
{
  "error": "Já existe um usuário cadastrado com este e-mail."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-05 — `POST /api/auth/login` — Status `200` (Login realizado com sucesso)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json
```
```json
{
  "email": "ana.silva@email.com",
  "password": "Senha@123"
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "message": {
      "type": "string"
    },
    "token": {
      "type": "string"
    },
    "tokenType": {
      "type": "string"
    },
    "expiresIn": {
      "type": "string"
    },
    "user": {
      "type": "object",
      "properties": {
        "id": {
          "type": "integer"
        },
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string",
          "format": "email"
        },
        "createdAt": {
          "type": "string",
          "format": "date-time"
        }
      }
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `200`):**
```json
{
  "message": "Login realizado com sucesso.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsIm5hbWUiOiJBbmEgU2lsdmEiLCJlbWFpbCI6ImFuYS5zaWx2YUBlbWFpbC5jb20iLCJpYXQiOjE3OTYzNDkxNDAsImV4cCI6MTc5NjM1NjM0MH0.kcByxpgh1FqJ4Ig9RuvzDtRZ7Dx0SWc27gz1m0TtDKE",
  "tokenType": "Bearer",
  "expiresIn": "2h",
  "user": {
    "id": 1,
    "name": "Ana Silva",
    "email": "ana.silva@email.com",
    "createdAt": "2026-12-04T01:49:28.068Z"
  }
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-06 — `POST /api/auth/login` — Status `400` (Campos obrigatórios ausentes)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json
```
```json
{}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `400`):**
```json
{
  "error": "E-mail e senha são obrigatórios."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-07 — `POST /api/auth/login` — Status `401` (Credenciais inválidas)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json
```
```json
{
  "email": "ana.silva@email.com",
  "password": "SenhaIncorreta"
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `401`):**
```json
{
  "error": "E-mail ou senha inválidos."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-08 — `GET /api/auth/me` — Status `200` (Dados do usuário autenticado)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/auth/me
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "user": {
      "type": "object",
      "properties": {
        "id": {
          "type": "integer"
        },
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string",
          "format": "email"
        },
        "createdAt": {
          "type": "string",
          "format": "date-time"
        }
      }
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `200`):**
```json
{
  "user": {
    "id": 1,
    "name": "Ana Silva",
    "email": "ana.silva@email.com",
    "createdAt": "2026-12-04T01:49:28.068Z"
  }
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-09 — `GET /api/auth/me` — Status `401` (Token ausente, inválido ou expirado)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/auth/me
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `401`):**
```json
{
  "error": "Token de autenticação não fornecido. Utilize \"Bearer <token>\"."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-10 — `GET /api/products` — Status `200` (Lista de produtos)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/products
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "total": {
      "type": "integer"
    },
    "products": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer"
          },
          "name": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "price": {
            "type": "number",
            "format": "float"
          },
          "stock": {
            "type": "integer"
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          }
        }
      }
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `200`):**
```json
{
  "total": 6,
  "products": [
    {
      "id": 1,
      "name": "Arroz Tipo 1 5kg",
      "description": "Arroz branco longo fino pacote de 5kg",
      "price": 28.9,
      "stock": 50,
      "createdAt": "2026-12-04T01:49:28.069Z"
    },
    {
      "id": 2,
      "name": "Feijão Carioca 1kg",
      "description": "Feijão carioca tipo 1 pacote de 1kg",
      "price": 8.5,
      "stock": 80,
      "createdAt": "2026-12-04T01:49:28.070Z"
    },
    {
      "id": 3,
      "name": "Café Torrado e Moído 500g",
      "description": "Café tradicional torra média pacote de 500g",
      "price": 19.9,
      "stock": 40,
      "createdAt": "2026-12-04T01:49:28.070Z"
    },
    {
      "id": 4,
      "name": "Leite Integral 1L",
      "description": "Leite UHT integral caixa de 1 litro",
      "price": 5.4,
      "stock": 100,
      "createdAt": "2026-12-04T01:49:28.071Z"
    },
    {
      "id": 5,
      "name": "Azeite Extra Virgem 500ml",
      "description": "Azeite de oliva extra virgem garrafa de 500ml",
      "price": 42,
      "stock": 25,
      "createdAt": "2026-12-04T01:49:28.071Z"
    },
    {
      "id": 6,
      "name": "Macarrão Espaguete 500g",
      "description": "Massa de sêmola espaguete nº 8 pacote de 500g",
      "price": 4.8,
      "stock": 60,
      "createdAt": "2026-12-04T01:49:28.072Z"
    }
  ]
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-11 — `POST /api/products` — Status `201` (Produto cadastrado com sucesso)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/products
Content-Type: application/json
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```
```json
{
  "name": "Produto Schema 1796349140430",
  "description": "Produto criado para validação de JSON Schema",
  "price": 15.9,
  "stock": 20
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "message": {
      "type": "string"
    },
    "product": {
      "type": "object",
      "properties": {
        "id": {
          "type": "integer"
        },
        "name": {
          "type": "string"
        },
        "description": {
          "type": "string"
        },
        "price": {
          "type": "number",
          "format": "float"
        },
        "stock": {
          "type": "integer"
        },
        "createdAt": {
          "type": "string",
          "format": "date-time"
        }
      }
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `201`):**
```json
{
  "message": "Produto cadastrado com sucesso.",
  "product": {
    "id": 7,
    "name": "Produto Schema 1796349140430",
    "description": "Produto criado para validação de JSON Schema",
    "price": 15.9,
    "stock": 20,
    "createdAt": "2026-12-04T01:52:20.674Z"
  }
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-12 — `POST /api/products` — Status `400` (Dados do produto inválidos)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/products
Content-Type: application/json
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```
```json
{
  "name": "A",
  "price": -5
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `400`):**
```json
{
  "error": "O nome do produto é obrigatório e deve ter pelo menos 2 caracteres."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-13 — `POST /api/products` — Status `401` (Não autenticado)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/products
Content-Type: application/json
```
```json
{
  "name": "Produto Sem Token 1796349140430",
  "price": 10
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `401`):**
```json
{
  "error": "Token de autenticação não fornecido. Utilize \"Bearer <token>\"."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-14 — `POST /api/products` — Status `409` (Produto com este nome já existe)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/products
Content-Type: application/json
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```
```json
{
  "name": "Arroz Tipo 1 5kg",
  "price": 28.9
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `409`):**
```json
{
  "error": "Já existe um produto cadastrado com este nome."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-15 — `GET /api/products/{id}` — Status `200` (Produto encontrado)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/products/1
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "product": {
      "type": "object",
      "properties": {
        "id": {
          "type": "integer"
        },
        "name": {
          "type": "string"
        },
        "description": {
          "type": "string"
        },
        "price": {
          "type": "number",
          "format": "float"
        },
        "stock": {
          "type": "integer"
        },
        "createdAt": {
          "type": "string",
          "format": "date-time"
        }
      }
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `200`):**
```json
{
  "product": {
    "id": 1,
    "name": "Arroz Tipo 1 5kg",
    "description": "Arroz branco longo fino pacote de 5kg",
    "price": 28.9,
    "stock": 50,
    "createdAt": "2026-12-04T01:49:28.069Z"
  }
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-16 — `GET /api/products/{id}` — Status `400` (ID inválido)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/products/abc
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `400`):**
```json
{
  "error": "ID do produto inválido."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-17 — `GET /api/products/{id}` — Status `404` (Produto não encontrado)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/products/999999
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `404`):**
```json
{
  "error": "Produto não encontrado."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-18 — `POST /api/purchases` — Status `201` (Compra realizada com sucesso)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/purchases
Content-Type: application/json
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```
```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 1
    }
  ]
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "message": {
      "type": "string"
    },
    "purchase": {
      "type": "object",
      "properties": {
        "id": {
          "type": "integer"
        },
        "userId": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "productId": {
                "type": "integer"
              },
              "productName": {
                "type": "string"
              },
              "unitPrice": {
                "type": "number",
                "format": "float"
              },
              "quantity": {
                "type": "integer"
              },
              "subtotal": {
                "type": "number",
                "format": "float"
              }
            }
          }
        },
        "totalAmount": {
          "type": "number",
          "format": "float"
        },
        "status": {
          "type": "string"
        },
        "createdAt": {
          "type": "string",
          "format": "date-time"
        }
      }
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `201`):**
```json
{
  "message": "Compra realizada com sucesso.",
  "purchase": {
    "id": 4,
    "userId": 1,
    "items": [
      {
        "productId": 1,
        "productName": "Arroz Tipo 1 5kg",
        "unitPrice": 28.9,
        "quantity": 1,
        "subtotal": 28.9
      }
    ],
    "totalAmount": 28.9,
    "status": "CONFIRMED",
    "createdAt": "2026-12-04T01:52:20.710Z"
  }
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-19 — `POST /api/purchases` — Status `400` (Itens inválidos ou estoque insuficiente)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/purchases
Content-Type: application/json
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```
```json
{
  "items": []
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `400`):**
```json
{
  "error": "A compra deve conter uma lista não vazia de itens."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-20 — `POST /api/purchases` — Status `401` (Não autenticado)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/purchases
Content-Type: application/json
```
```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 1
    }
  ]
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `401`):**
```json
{
  "error": "Token de autenticação não fornecido. Utilize \"Bearer <token>\"."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-21 — `POST /api/purchases` — Status `404` (Produto informado não encontrado)

**1) Requisição enviada:**
```http
POST http://localhost:3000/api/purchases
Content-Type: application/json
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```
```json
{
  "items": [
    {
      "productId": 999999,
      "quantity": 1
    }
  ]
}
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `404`):**
```json
{
  "error": "Produto com ID 999999 não encontrado."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-22 — `GET /api/purchases` — Status `200` (Lista de compras do usuário)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/purchases
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "total": {
      "type": "integer"
    },
    "purchases": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer"
          },
          "userId": {
            "type": "integer"
          },
          "items": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "productId": {
                  "type": "integer"
                },
                "productName": {
                  "type": "string"
                },
                "unitPrice": {
                  "type": "number",
                  "format": "float"
                },
                "quantity": {
                  "type": "integer"
                },
                "subtotal": {
                  "type": "number",
                  "format": "float"
                }
              }
            }
          },
          "totalAmount": {
            "type": "number",
            "format": "float"
          },
          "status": {
            "type": "string"
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          }
        }
      }
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `200`):**
```json
{
  "total": 3,
  "purchases": [
    {
      "id": 1,
      "userId": 1,
      "items": [
        {
          "productId": 1,
          "productName": "Arroz Tipo 1 5kg",
          "unitPrice": 28.9,
          "quantity": 2,
          "subtotal": 57.8
        },
        {
          "productId": 2,
          "productName": "Feijão Carioca 1kg",
          "unitPrice": 8.5,
          "quantity": 3,
          "subtotal": 25.5
        },
        {
          "productId": 3,
          "productName": "Café Torrado e Moído 500g",
          "unitPrice": 19.9,
          "quantity": 2,
          "subtotal": 39.8
        }
      ],
      "totalAmount": 123.1,
      "status": "CONFIRMED",
      "createdAt": "2026-12-04T01:49:28.072Z"
    },
    {
      "id": 3,
      "userId": 1,
      "items": [
        {
          "productId": 6,
          "productName": "Macarrão Espaguete 500g",
          "unitPrice": 4.8,
          "quantity": 4,
          "subtotal": 19.2
        },
        {
          "productId": 5,
          "productName": "Azeite Extra Virgem 500ml",
          "unitPrice": 42,
          "quantity": 1,
          "subtotal": 42
        }
      ],
      "totalAmount": 61.2,
      "status": "CONFIRMED",
      "createdAt": "2026-12-04T01:49:28.073Z"
    },
    {
      "id": 4,
      "userId": 1,
      "items": [
        {
          "productId": 1,
          "productName": "Arroz Tipo 1 5kg",
          "unitPrice": 28.9,
          "quantity": 1,
          "subtotal": 28.9
        }
      ],
      "totalAmount": 28.9,
      "status": "CONFIRMED",
      "createdAt": "2026-12-04T01:52:20.710Z"
    }
  ]
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-23 — `GET /api/purchases` — Status `401` (Não autenticado)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/purchases
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `401`):**
```json
{
  "error": "Token de autenticação não fornecido. Utilize \"Bearer <token>\"."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-24 — `GET /api/purchases/{id}` — Status `200` (Detalhes da compra)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/purchases/1
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "purchase": {
      "type": "object",
      "properties": {
        "id": {
          "type": "integer"
        },
        "userId": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "productId": {
                "type": "integer"
              },
              "productName": {
                "type": "string"
              },
              "unitPrice": {
                "type": "number",
                "format": "float"
              },
              "quantity": {
                "type": "integer"
              },
              "subtotal": {
                "type": "number",
                "format": "float"
              }
            }
          }
        },
        "totalAmount": {
          "type": "number",
          "format": "float"
        },
        "status": {
          "type": "string"
        },
        "createdAt": {
          "type": "string",
          "format": "date-time"
        }
      }
    }
  }
}
```

**3) JSON retornado no corpo da resposta (Status `200`):**
```json
{
  "purchase": {
    "id": 1,
    "userId": 1,
    "items": [
      {
        "productId": 1,
        "productName": "Arroz Tipo 1 5kg",
        "unitPrice": 28.9,
        "quantity": 2,
        "subtotal": 57.8
      },
      {
        "productId": 2,
        "productName": "Feijão Carioca 1kg",
        "unitPrice": 8.5,
        "quantity": 3,
        "subtotal": 25.5
      },
      {
        "productId": 3,
        "productName": "Café Torrado e Moído 500g",
        "unitPrice": 19.9,
        "quantity": 2,
        "subtotal": 39.8
      }
    ],
    "totalAmount": 123.1,
    "status": "CONFIRMED",
    "createdAt": "2026-12-04T01:49:28.072Z"
  }
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-25 — `GET /api/purchases/{id}` — Status `400` (ID inválido)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/purchases/abc
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `400`):**
```json
{
  "error": "ID da compra inválido."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-26 — `GET /api/purchases/{id}` — Status `401` (Não autenticado)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/purchases/1
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `401`):**
```json
{
  "error": "Token de autenticação não fornecido. Utilize \"Bearer <token>\"."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-27 — `GET /api/purchases/{id}` — Status `403` (Compra pertence a outro usuário)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/purchases/2
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `403`):**
```json
{
  "error": "Você não tem permissão para visualizar esta compra."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---

### TC-28 — `GET /api/purchases/{id}` — Status `404` (Compra não encontrada)

**1) Requisição enviada:**
```http
GET http://localhost:3000/api/purchases/999999
Authorization: Bearer <JWT_OBTIDO_NO_TC-05>
```

**2) JSON Schema esperado:**
```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    }
  },
  "required": [
    "error"
  ]
}
```

**3) JSON retornado no corpo da resposta (Status `404`):**
```json
{
  "error": "Compra não encontrada."
}
```

**4) Possíveis erros identificados:**
Nenhum erro identificado. Resposta em conformidade com o JSON Schema.

---
