# Testes de Performance com k6

Esta pasta contém os testes de performance desenvolvidos com **k6** para avaliar o **fluxo principal (respostas `2XX`)** de todas as 10 operações da API de Controle de Compras.

## Perfil de Carga e Critérios de Aceitação

Definidos de forma centralizada em `k6/config/config.js`:

- **Usuários Virtuais (VUs):** 50 usuários virtuais simultâneos
- **Ramp-up:** 5 segundos (`0 -> 50 VUs`)
- **Sustentação:** 10 segundos (`50 VUs`)
- **Ramp-down:** 5 segundos (`50 -> 0 VUs`)
- **Thresholds:**
  - `http_req_duration`: `p(95) < 200` (percentil 95 menor que 200ms)
  - `http_req_failed`: `rate < 0.01`
  - `checks`: `rate == 1.0` (100% das validações funcionais 2XX aprovadas)

## Estrutura de Pastas

```text
k6/
├── config/
│   └── config.js                     # URL base, credenciais, stages e thresholds
├── helpers/
│   ├── auth.helper.js                # registerUser, loginUser, authenticate, getAuthenticatedUser
│   ├── data.helper.js                # Geradores de payloads únicos (evitam conflito 409)
│   ├── health.helper.js              # getHealth
│   ├── http.helper.js                # Headers JSON/Bearer, tags e parse seguro de JSON
│   ├── products.helper.js            # listProducts, getProductById, createProduct, createHighStockProduct
│   └── purchases.helper.js           # createPurchase, listPurchases, getPurchaseById, getOrCreateUserPurchaseId
├── tests/
│   ├── health/
│   │   └── get-health.test.js        # GET /api/health (200)
│   ├── auth/
│   │   ├── post-register.test.js     # POST /api/auth/register (201)
│   │   ├── post-login.test.js        # POST /api/auth/login (200)
│   │   └── get-me.test.js            # GET /api/auth/me (200)
│   ├── products/
│   │   ├── get-products.test.js      # GET /api/products (200)
│   │   ├── post-products.test.js     # POST /api/products (201)
│   │   └── get-product-by-id.test.js # GET /api/products/{id} (200)
│   └── purchases/
│       ├── post-purchases.test.js    # POST /api/purchases (201)
│       ├── get-purchases.test.js     # GET /api/purchases (200)
│       └── get-purchase-by-id.test.js# GET /api/purchases/{id} (200)
└── run-all.ps1                       # Script PowerShell para executar toda a suíte
```

## Como Executar

1. Certifique-se de que a API está em execução em outro terminal:

```bash
npm start
```

2. Execute um script individual com `k6 run`:

```bash
k6 run k6/tests/health/get-health.test.js
k6 run k6/tests/auth/post-register.test.js
k6 run k6/tests/auth/post-login.test.js
k6 run k6/tests/auth/get-me.test.js
k6 run k6/tests/products/get-products.test.js
k6 run k6/tests/products/post-products.test.js
k6 run k6/tests/products/get-product-by-id.test.js
k6 run k6/tests/purchases/post-purchases.test.js
k6 run k6/tests/purchases/get-purchases.test.js
k6 run k6/tests/purchases/get-purchase-by-id.test.js
```

3. Ou execute toda a suíte de uma vez no PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File k6/run-all.ps1
```

### Variáveis de Ambiente Opcionais

Você pode sobrescrever os valores padrão passando `-e` ao `k6 run`:

```bash
k6 run -e API_BASE_URL=http://localhost:3000 -e TEST_USER_EMAIL=ana.silva@email.com -e TEST_USER_PASSWORD=Senha@123 k6/tests/auth/post-login.test.js
```
