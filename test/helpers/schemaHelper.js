const fs = require('fs');
const { expect } = require('chai');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const addContext = require('mochawesome/addContext');
const { SWAGGER_PATH, API_BASE_URL } = require('./envHelper');

const swaggerDocument = JSON.parse(fs.readFileSync(SWAGGER_PATH, 'utf8'));

const ajv = new Ajv({
  allErrors: true,
  strict: false,
});
addFormats(ajv);

function resolveSchema(schema, doc = swaggerDocument) {
  if (!schema || typeof schema !== 'object') {
    return schema;
  }

  if (schema.$ref) {
    const refParts = schema.$ref.replace(/^#\//, '').split('/');
    let resolved = doc;
    for (const part of refParts) {
      resolved = resolved[part];
    }
    return resolveSchema(resolved, doc);
  }

  if (Array.isArray(schema)) {
    return schema.map((item) => resolveSchema(item, doc));
  }

  const clone = {};
  for (const [key, value] of Object.entries(schema)) {
    if (key === 'example') {
      continue;
    }
    clone[key] = resolveSchema(value, doc);
  }

  if (clone.type === 'object' && clone.properties) {
    clone.additionalProperties = false;
    if (!clone.required) {
      clone.required = Object.keys(clone.properties);
    }
  }

  return clone;
}

function getExpectedResponseSchema(swaggerPath, method, statusCode) {
  const operation = swaggerDocument.paths?.[swaggerPath]?.[method.toLowerCase()];
  if (!operation) {
    throw new Error(`Operação não encontrada no Swagger: ${method.toUpperCase()} ${swaggerPath}`);
  }

  const responseSpec = operation.responses?.[String(statusCode)];
  if (!responseSpec) {
    throw new Error(
      `Status ${statusCode} não documentado no Swagger para ${method.toUpperCase()} ${swaggerPath}`
    );
  }

  const rawSchema = responseSpec.content?.['application/json']?.schema;
  if (!rawSchema) {
    throw new Error(
      `JSON Schema não encontrado no Swagger para ${method.toUpperCase()} ${swaggerPath} [${statusCode}]`
    );
  }

  return resolveSchema(rawSchema);
}

function maskSensitiveBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return body;
  }
  const clone = { ...body };
  if ('password' in clone) {
    clone.password = '[REDACTED]';
  }
  return clone;
}

function assertSchemaConformance({
  mochaContext,
  response,
  swaggerPath,
  method,
  endpoint,
  expectedStatus,
  requestBody = undefined,
  authenticated = false,
}) {
  const expectedSchema = getExpectedResponseSchema(swaggerPath, method, expectedStatus);
  const validate = ajv.compile(expectedSchema);
  const isValid = validate(response.body);

  if (mochaContext) {
    addContext(mochaContext, {
      title: '1) Requisição enviada',
      value: {
        method: method.toUpperCase(),
        url: `${API_BASE_URL}${endpoint || swaggerPath}`,
        authenticated,
        ...(requestBody !== undefined ? { body: maskSensitiveBody(requestBody) } : {}),
      },
    });
    addContext(mochaContext, {
      title: '2) JSON Schema esperado',
      value: expectedSchema,
    });
    addContext(mochaContext, {
      title: `3) JSON retornado (Status ${response.status})`,
      value: response.body,
    });
    addContext(mochaContext, {
      title: '4) Possíveis erros identificados',
      value: isValid && response.status === expectedStatus
        ? 'Nenhum erro identificado.'
        : {
            statusMismatch: response.status !== expectedStatus
              ? `Esperado ${expectedStatus}, recebido ${response.status}`
              : null,
            schemaErrors: validate.errors || [],
          },
    });
  }

  expect(response.status, 'Status HTTP divergente do esperado').to.equal(expectedStatus);
  expect(response.headers['content-type'], 'Content-Type deve ser application/json').to.include(
    'application/json'
  );
  expect(
    isValid,
    `Resposta fora do JSON Schema: ${ajv.errorsText(validate.errors)}`
  ).to.be.true;
}

module.exports = {
  getExpectedResponseSchema,
  assertSchemaConformance,
};
