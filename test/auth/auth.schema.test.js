const { apiClient } = require('../helpers/httpHelper');
const { login, bearerHeader } = require('../helpers/authHelper');
const { assertSchemaConformance } = require('../helpers/schemaHelper');
const {
  TEST_USER_EMAIL,
  TEST_USER_PASSWORD,
  TEST_NEW_USER_PASSWORD,
  TEST_INVALID_PASSWORD,
} = require('../helpers/envHelper');
const authData = require('../fixtures/auth.data.json');

describe('Módulo Auth — Validação de JSON Schema', function () {
  let token;

  before(async function () {
    const auth = await login();
    token = auth.token;
  });

  describe('POST /api/auth/register', function () {
    it('TC-02 | POST /api/auth/register [201] — deve validar JSON Schema ao cadastrar novo usuário', async function () {
      const { name, emailPrefix, emailDomain } = authData.registerValidTemplate;
      const payload = {
        name,
        email: `${emailPrefix}.${Date.now()}@${emailDomain}`,
        password: TEST_NEW_USER_PASSWORD,
      };

      const response = await apiClient()
        .post('/api/auth/register')
        .set('Content-Type', 'application/json')
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/auth/register',
        method: 'post',
        endpoint: '/api/auth/register',
        expectedStatus: 201,
        requestBody: payload,
      });
    });

    it('TC-03 | POST /api/auth/register [400] — deve validar JSON Schema para dados inválidos', async function () {
      const payload = authData.registerInvalid;

      const response = await apiClient()
        .post('/api/auth/register')
        .set('Content-Type', 'application/json')
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/auth/register',
        method: 'post',
        endpoint: '/api/auth/register',
        expectedStatus: 400,
        requestBody: payload,
      });
    });

    it('TC-04 | POST /api/auth/register [409] — deve validar JSON Schema para e-mail já cadastrado', async function () {
      const payload = {
        name: authData.registerConflictName,
        email: TEST_USER_EMAIL,
        password: TEST_USER_PASSWORD,
      };

      const response = await apiClient()
        .post('/api/auth/register')
        .set('Content-Type', 'application/json')
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/auth/register',
        method: 'post',
        endpoint: '/api/auth/register',
        expectedStatus: 409,
        requestBody: payload,
      });
    });
  });

  describe('POST /api/auth/login', function () {
    it('TC-05 | POST /api/auth/login [200] — deve validar JSON Schema ao realizar login com sucesso', async function () {
      const payload = {
        email: TEST_USER_EMAIL,
        password: TEST_USER_PASSWORD,
      };

      const response = await apiClient()
        .post('/api/auth/login')
        .set('Content-Type', 'application/json')
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/auth/login',
        method: 'post',
        endpoint: '/api/auth/login',
        expectedStatus: 200,
        requestBody: payload,
      });
    });

    it('TC-06 | POST /api/auth/login [400] — deve validar JSON Schema para campos obrigatórios ausentes', async function () {
      const payload = authData.loginMissingFields;

      const response = await apiClient()
        .post('/api/auth/login')
        .set('Content-Type', 'application/json')
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/auth/login',
        method: 'post',
        endpoint: '/api/auth/login',
        expectedStatus: 400,
        requestBody: payload,
      });
    });

    it('TC-07 | POST /api/auth/login [401] — deve validar JSON Schema para credenciais inválidas', async function () {
      const payload = {
        email: TEST_USER_EMAIL,
        password: TEST_INVALID_PASSWORD,
      };

      const response = await apiClient()
        .post('/api/auth/login')
        .set('Content-Type', 'application/json')
        .send(payload);

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/auth/login',
        method: 'post',
        endpoint: '/api/auth/login',
        expectedStatus: 401,
        requestBody: payload,
      });
    });
  });

  describe('GET /api/auth/me', function () {
    it('TC-08 | GET /api/auth/me [200] — deve validar JSON Schema com token válido', async function () {
      const response = await apiClient()
        .get('/api/auth/me')
        .set('Authorization', bearerHeader(token));

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/auth/me',
        method: 'get',
        endpoint: '/api/auth/me',
        expectedStatus: 200,
        authenticated: true,
      });
    });

    it('TC-09 | GET /api/auth/me [401] — deve validar JSON Schema sem token de autenticação', async function () {
      const response = await apiClient().get('/api/auth/me');

      assertSchemaConformance({
        mochaContext: this,
        response,
        swaggerPath: '/api/auth/me',
        method: 'get',
        endpoint: '/api/auth/me',
        expectedStatus: 401,
      });
    });
  });
});
