import { check, sleep } from 'k6';
import { createOptions, THINK_TIME_SECONDS } from '../../config/config.js';
import { getProductById, listProducts } from '../../helpers/products.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export function setup() {
  const response = listProducts({ phase: 'setup' });
  const body = parseJsonSafe(response);

  if (response.status !== 200 || !body || !Array.isArray(body.products) || body.products.length === 0) {
    throw new Error(`Falha ao obter produto existente no setup (status ${response.status}): ${response.body}`);
  }

  return { productId: body.products[0].id };
}

export default function (data) {
  const response = getProductById(data.productId);
  const body = parseJsonSafe(response);

  check(response, {
    'GET /api/products/{id} retorna status 200': (r) => r.status === 200,
    'GET /api/products/{id} retorna o produto consultado': () =>
      body !== null && body.product && body.product.id === data.productId,
  });

  sleep(THINK_TIME_SECONDS);
}
