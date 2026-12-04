const { apiClient } = require('../helpers/httpHelper');
const { login, bearerHeader } = require('../helpers/authHelper');
const { assertSchemaConformance } = require('../helpers/schemaHelper');
const productsData = require('../fixtures/products.data.json');

describe('Módulo Products — Validação de JSON Schema', function () {
  let token;

  before(async function () {
    const auth = await login();
    token = auth.token;
  });

  describe('GET /api/products', function () {
    it('TC-10 | GET /api/products [200] — deve validar JSON Schema da listagem de produtos', async function () {
      const response = await apiClient().get('/api/products');

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/products',
        method: 'get',
        endpoint: '/api/products',
        expectedStatus: 200,
      });
    });
  });

  describe('POST /api/products', function () {
    it('TC-11 | POST /api/products [201] — deve validar JSON Schema ao cadastrar novo produto', async function () {
      const { namePrefix, description, price, stock } = productsData.createValidTemplate;
      const payload = {
        name: `${namePrefix} ${Date.now()}`,
        description,
        price,
        stock,
      };

      const response = await apiClient()
        .post('/api/products')
        .set('Content-Type', 'application/json')
        .set('Authorization', bearerHeader(token))
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/products',
        method: 'post',
        endpoint: '/api/products',
        expectedStatus: 201,
        requestBody: payload,
        authenticated: true,
      });
    });

    it('TC-12 | POST /api/products [400] — deve validar JSON Schema para dados de produto inválidos', async function () {
      const payload = productsData.createInvalid;

      const response = await apiClient()
        .post('/api/products')
        .set('Content-Type', 'application/json')
        .set('Authorization', bearerHeader(token))
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/products',
        method: 'post',
        endpoint: '/api/products',
        expectedStatus: 400,
        requestBody: payload,
        authenticated: true,
      });
    });

    it('TC-13 | POST /api/products [401] — deve validar JSON Schema sem autenticação', async function () {
      const { namePrefix, price } = productsData.createUnauthenticatedTemplate;
      const payload = {
        name: `${namePrefix} ${Date.now()}`,
        price,
      };

      const response = await apiClient()
        .post('/api/products')
        .set('Content-Type', 'application/json')
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/products',
        method: 'post',
        endpoint: '/api/products',
        expectedStatus: 401,
        requestBody: payload,
      });
    });

    it('TC-14 | POST /api/products [409] — deve validar JSON Schema para produto com nome duplicado', async function () {
      const payload = productsData.createConflict;

      const response = await apiClient()
        .post('/api/products')
        .set('Content-Type', 'application/json')
        .set('Authorization', bearerHeader(token))
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/products',
        method: 'post',
        endpoint: '/api/products',
        expectedStatus: 409,
        requestBody: payload,
        authenticated: true,
      });
    });
  });

  describe('GET /api/products/{id}', function () {
    it('TC-15 | GET /api/products/{id} [200] — deve validar JSON Schema ao consultar produto existente', async function () {
      const endpoint = `/api/products/${productsData.ids.existing}`;
      const response = await apiClient().get(endpoint);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/products/{id}',
        method: 'get',
        endpoint,
        expectedStatus: 200,
      });
    });

    it('TC-16 | GET /api/products/{id} [400] — deve validar JSON Schema para ID inválido', async function () {
      const endpoint = `/api/products/${productsData.ids.invalid}`;
      const response = await apiClient().get(endpoint);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/products/{id}',
        method: 'get',
        endpoint,
        expectedStatus: 400,
      });
    });

    it('TC-17 | GET /api/products/{id} [404] — deve validar JSON Schema para produto não encontrado', async function () {
      const endpoint = `/api/products/${productsData.ids.notFound}`;
      const response = await apiClient().get(endpoint);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/products/{id}',
        method: 'get',
        endpoint,
        expectedStatus: 404,
      });
    });
  });
});
