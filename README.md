# API de Controle de Compras (`api-com-ia`)

## Descrição

API REST desenvolvida em **JavaScript (Node.js)** com **Express** para controle de compras domésticas. Uma compra representa uma lista de produtos e suas respectivas quantidades que o usuário autenticado deseja adquirir.

Projeto desenvolvido no contexto do treinamento **"Testes e Automação de Testes de API Usando IA"** com Julio de Lima.

### Principais características

- **Framework:** Express
- **Autenticação:** Tokens JWT (`Bearer Token`) com senhas criptografadas via `bcryptjs`
- **Banco de dados:** Em memória (sem necessidade de instalação externa), pré-populado com dados de teste
- **Documentação interativa:** OpenAPI 3.0 / Swagger UI (`swagger.json` renderizado em `/api-docs`)
- **Logs estruturados por camada:** Eventos internos registrados no console e em arquivo (`logs/application.log`, formato JSON Lines), identificados por camada (`SERVER`, `MIDDLEWARE`, `CONTROLLER`, `SERVICE`, `MODEL`, `REPOSITORY`), nível (`DEBUG`, `INFO`, `WARN`, `ERROR`) e `requestId` de correlação (também retornado no header `X-Request-Id`), com mascaramento automático de dados sensíveis (`password`, `token`, `authorization`)
- **Arquitetura em camadas:**
  - `src/server/` — Inicialização do servidor, configuração do Express, Swagger e montagem dos controllers
  - `src/controllers/` — Registro direto das rotas e verbos HTTP (`express.Router`), recebimento de requisições e envio de respostas
  - `src/middlewares/` — Autenticação JWT e tratamento centralizado de erros
  - `src/services/` — Regras de negócio, validações e cálculos
  - `src/models/` — Entidades de domínio (`User`, `Product`, `Purchase`, `AppError`)
  - `src/repositories/` — Acesso a dados e banco em memória com carga inicial (`seed`)

---

## Como instalar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- npm (instalado junto com o Node.js)

### Passo a passo

1. Clone o repositório e acesse a pasta do projeto:

```bash
git clone <url-do-repositorio>
cd api-com-ia
```

2. Instale as dependências:

```bash
npm install
```

3. *(Opcional)* Crie um arquivo `.env` na raiz do projeto com base no `.env.example` para personalizar porta ou segredo JWT:

```env
PORT=3000
JWT_SECRET=chave-secreta-super-segura-api-compras
JWT_EXPIRES_IN=2h
LOG_LEVEL=DEBUG
LOG_TO_FILE=true
```

> Caso não crie o arquivo `.env`, a API funciona normalmente utilizando os valores padrão (`PORT=3000`, `JWT_EXPIRES_IN=2h`).

4. Inicie o servidor:

```bash
# Modo padrão
npm start

# Modo desenvolvimento (reinicia automaticamente ao salvar arquivos)
npm run dev
```

---

## Endpoints

Os endpoints protegidos exigem o cabeçalho HTTP:

```http
Authorization: Bearer <seu_token_jwt>
```

### Resumo das rotas

| Método | Rota | Autenticação | Descrição |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/auth/register` | Não | Cadastro de novo usuário |
| `POST` | `/api/auth/login` | Não | Login de usuário e geração de token JWT |
| `GET` | `/api/auth/me` | Sim (JWT) | Retorna os dados do usuário autenticado |
| `POST` | `/api/products` | Sim (JWT) | Cadastro de novo produto |
| `GET` | `/api/products` | Não | Lista todos os produtos cadastrados |
| `GET` | `/api/products/:id` | Não | Consulta um produto específico pelo ID |
| `POST` | `/api/purchases` | Sim (JWT) | Realização de uma nova compra |
| `GET` | `/api/purchases` | Sim (JWT) | Lista as compras do usuário autenticado |
| `GET` | `/api/purchases/:id` | Sim (JWT) | Consulta detalhes de uma compra do usuário autenticado |
| `GET` | `/api/health` | Não | Verifica se a API está em execução |
| `GET` | `/api-docs` | Não | Interface gráfica do Swagger UI |
| `GET` | `/swagger.json` | Não | Especificação OpenAPI em JSON |

### Exemplos de payloads dos endpoints principais

#### 1. Cadastro de usuário — `POST /api/auth/register`

```json
{
  "name": "Diego Ferreira",
  "email": "diego.ferreira@email.com",
  "password": "Senha@123"
}
```

#### 2. Login de usuário — `POST /api/auth/login`

```json
{
  "email": "ana.silva@email.com",
  "password": "Senha@123"
}
```

Retorna `token` (JWT) para ser enviado no cabeçalho `Authorization: Bearer <token>`.

#### 3. Cadastro de produto — `POST /api/products` *(JWT obrigatório)*

```json
{
  "name": "Açúcar Cristal 1kg",
  "description": "Açúcar cristal refinado pacote de 1kg",
  "price": 5.9,
  "stock": 35
}
```

> O campo `stock` é opcional (valor padrão: `100`).

#### 4. Realização de compra — `POST /api/purchases` *(JWT obrigatório)*

```json
{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 4, "quantity": 3 }
  ]
}
```

A API valida a existência dos produtos e o estoque disponível, desconta as quantidades compradas, calcula os subtotais e o `totalAmount`, e vincula a compra ao usuário autenticado.

---

## Dados de teste

Ao iniciar o servidor, o banco em memória é populado automaticamente com os seguintes registros:

### Usuários pré-cadastrados

| ID | Nome | E-mail | Senha |
| :---: | :--- | :--- | :--- |
| 1 | Ana Silva | `ana.silva@email.com` | `Senha@123` |
| 2 | Bruno Costa | `bruno.costa@email.com` | `Senha@123` |
| 3 | Carla Mendes | `carla.mendes@email.com` | `Senha@123` |

### Produtos pré-cadastrados

| ID | Nome | Preço (R$) | Estoque inicial |
| :---: | :--- | :---: | :---: |
| 1 | Arroz Tipo 1 5kg | 28.90 | 50 |
| 2 | Feijão Carioca 1kg | 8.50 | 80 |
| 3 | Café Torrado e Moído 500g | 19.90 | 40 |
| 4 | Leite Integral 1L | 5.40 | 100 |
| 5 | Azeite Extra Virgem 500ml | 42.00 | 25 |
| 6 | Macarrão Espaguete 500g | 4.80 | 60 |

### Compras pré-cadastradas

| ID | Usuário | Itens | Valor total (R$) |
| :---: | :--- | :--- | :---: |
| 1 | Ana Silva (ID 1) | 2x Arroz Tipo 1 5kg, 3x Feijão Carioca 1kg, 2x Café Torrado e Moído 500g | 123.10 |
| 2 | Bruno Costa (ID 2) | 6x Leite Integral 1L, 1x Azeite Extra Virgem 500ml | 74.40 |
| 3 | Ana Silva (ID 1) | 4x Macarrão Espaguete 500g, 1x Azeite Extra Virgem 500ml | 61.20 |

---

## URLs importantes

Com o servidor rodando localmente na porta padrão (`3000`):

- **Base URL da API:** `http://localhost:3000/api`
- **Documentação Swagger UI:** `http://localhost:3000/api-docs`
- **Especificação OpenAPI (JSON):** `http://localhost:3000/swagger.json`
- **Healthcheck:** `http://localhost:3000/api/health`
- **Raiz informativa:** `http://localhost:3000/`

---

## Notas finais

- **Persistência em memória:** Todos os dados criados ou alterados durante a execução permanecem apenas em memória. Ao reiniciar a aplicação, o estado inicial com os dados de teste é restaurado automaticamente.
- **Autenticação no Swagger UI:** Para testar os endpoints protegidos diretamente pelo Swagger UI, faça login em `POST /api/auth/login`, copie o valor do campo `token`, clique no botão **Authorize** no topo da página `/api-docs` e cole o token.
- **Testes automatizados de JSON Schema:** Implementados com **Mocha**, **Chai**, **Supertest**, **Ajv** e relatórios HTML via **Mochawesome**.
  - Estrutura organizada por módulo em `test/health/`, `test/auth/`, `test/products/` e `test/purchases/`, com funções reutilizáveis em `test/helpers/` e dados externos em JSON em `test/fixtures/`.
  - Variáveis de ambiente e credenciais de teste configuradas no arquivo `.env` na raiz do projeto (modelo em `.env.example`).
  - Com a API em execução (`npm start`), execute `npm test` (ou por módulo: `npm run test:health`, `npm run test:auth`, `npm run test:products`, `npm run test:purchases`).
  - O relatório HTML é gerado automaticamente em `mochawesome-report/relatorio-json-schema.html`.
  - Os testes também são executados automaticamente pelo GitHub Actions (`.github/workflows/ci.yml`) em todos os Pull Requests.
