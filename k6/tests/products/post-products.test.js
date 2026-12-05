import { check, sleep } from 'k6';
import { createOptions, THINK_TIME_SECONDS } from '../../config/config.js';
import { authenticate } from '../../helpers/auth.helper.js';
import { createProduct } from '../../helpers/products.helper.js';
import { buildProductPayload } from '../../helpers/data.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export function setup() {
  const { token } = authenticate();
  return { token };
}

export default function (data) {
  const payload = buildProductPayload();
  const response = createProduct(data.token, payload);
  const body = parseJsonSafe(response);

  check(response, {
    'POST /api/products retorna status 201': (r) => r.status === 201,
    'POST /api/products retorna produto criado': () =>
      body !== null && body.product && typeof body.product.id === 'number',
    'POST /api/products preserva nome do produto': () =>
      body !== null && body.product && body.product.name === payload.name,
  });

  sleep(THINK_TIME_SECONDS);
}
