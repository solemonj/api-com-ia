const { apiClient } = require('../helpers/httpHelper');
const { assertSchemaConformance } = require('../helpers/schemaHelper');

describe('Módulo Health — Validação de JSON Schema', function () {
  it('TC-01 | GET /api/health [200] — deve retornar resposta em conformidade com o JSON Schema', async function () {
    const response = await apiClient().get('/api/health');

    assertSchemaConformance({
      mochaContext: this,
      response,
      swaggerPath: '/api/health',
      method: 'get',
      endpoint: '/api/health',
      expectedStatus: 200,
    });
  });
});
