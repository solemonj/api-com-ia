const { apiClient } = require('../helpers/httpHelper');
const { login, bearerHeader } = require('../helpers/authHelper');
const { assertSchemaConformance } = require('../helpers/schemaHelper');
const purchasesData = require('../fixtures/purchases.data.json');

describe('Módulo Purchases — Validação de JSON Schema', function () {
  let token;

  before(async function () {
    const auth = await login();
    token = auth.token;
  });

  describe('POST /api/purchases', function () {
    it('TC-18 | POST /api/purchases [201] — deve validar JSON Schema ao realizar compra com sucesso', async function () {
      const payload = purchasesData.createValid;

      const response = await apiClient()
        .post('/api/purchases')
        .set('Content-Type', 'application/json')
        .set('Authorization', bearerHeader(token))
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases',
        method: 'post',
        endpoint: '/api/purchases',
        expectedStatus: 201,
        requestBody: payload,
        authenticated: true,
      });
    });

    it('TC-19 | POST /api/purchases [400] — deve validar JSON Schema para lista de itens vazia', async function () {
      const payload = purchasesData.createInvalidEmptyItems;

      const response = await apiClient()
        .post('/api/purchases')
        .set('Content-Type', 'application/json')
        .set('Authorization', bearerHeader(token))
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases',
        method: 'post',
        endpoint: '/api/purchases',
        expectedStatus: 400,
        requestBody: payload,
        authenticated: true,
      });
    });

    it('TC-20 | POST /api/purchases [401] — deve validar JSON Schema sem autenticação', async function () {
      const payload = purchasesData.createUnauthenticated;

      const response = await apiClient()
        .post('/api/purchases')
        .set('Content-Type', 'application/json')
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases',
        method: 'post',
        endpoint: '/api/purchases',
        expectedStatus: 401,
        requestBody: payload,
      });
    });

    it('TC-21 | POST /api/purchases [404] — deve validar JSON Schema para produto inexistente na compra', async function () {
      const payload = purchasesData.createProductNotFound;

      const response = await apiClient()
        .post('/api/purchases')
        .set('Content-Type', 'application/json')
        .set('Authorization', bearerHeader(token))
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases',
        method: 'post',
        endpoint: '/api/purchases',
        expectedStatus: 404,
        requestBody: payload,
        authenticated: true,
      });
    });
  });

  describe('GET /api/purchases', function () {
    it('TC-22 | GET /api/purchases [200] — deve validar JSON Schema ao listar compras do usuário', async function () {
      const response = await apiClient()
        .get('/api/purchases')
        .set('Authorization', bearerHeader(token));

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases',
        method: 'get',
        endpoint: '/api/purchases',
        expectedStatus: 200,
        authenticated: true,
      });
    });

    it('TC-23 | GET /api/purchases [401] — deve validar JSON Schema sem autenticação', async function () {
      const response = await apiClient().get('/api/purchases');

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases',
        method: 'get',
        endpoint: '/api/purchases',
        expectedStatus: 401,
      });
    });
  });

  describe('GET /api/purchases/{id}', function () {
    it('TC-24 | GET /api/purchases/{id} [200] — deve validar JSON Schema ao consultar compra do usuário', async function () {
      const endpoint = `/api/purchases/${purchasesData.ids.existingOwn}`;
      const response = await apiClient()
        .get(endpoint)
        .set('Authorization', bearerHeader(token));

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases/{id}',
        method: 'get',
        endpoint,
        expectedStatus: 200,
        authenticated: true,
      });
    });

    it('TC-25 | GET /api/purchases/{id} [400] — deve validar JSON Schema para ID inválido', async function () {
      const endpoint = `/api/purchases/${purchasesData.ids.invalid}`;
      const response = await apiClient()
        .get(endpoint)
        .set('Authorization', bearerHeader(token));

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases/{id}',
        method: 'get',
        endpoint,
        expectedStatus: 400,
        authenticated: true,
      });
    });

    it('TC-26 | GET /api/purchases/{id} [401] — deve validar JSON Schema sem autenticação', async function () {
      const endpoint = `/api/purchases/${purchasesData.ids.existingOwn}`;
      const response = await apiClient().get(endpoint);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases/{id}',
        method: 'get',
        endpoint,
        expectedStatus: 401,
      });
    });

    it('TC-27 | GET /api/purchases/{id} [403] — deve validar JSON Schema para compra de outro usuário', async function () {
      const endpoint = `/api/purchases/${purchasesData.ids.otherUser}`;
      const response = await apiClient()
        .get(endpoint)
        .set('Authorization', bearerHeader(token));

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases/{id}',
        method: 'get',
        endpoint,
        expectedStatus: 403,
        authenticated: true,
      });
    });

    it('TC-28 | GET /api/purchases/{id} [404] — deve validar JSON Schema para compra não encontrada', async function () {
      const endpoint = `/api/purchases/${purchasesData.ids.notFound}`;
      const response = await apiClient()
        .get(endpoint)
        .set('Authorization', bearerHeader(token));

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/purchases/{id}',
        method: 'get',
        endpoint,
        expectedStatus: 404,
        authenticated: true,
      });
    });
  });
});
