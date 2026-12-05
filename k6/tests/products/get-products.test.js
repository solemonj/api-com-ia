import { check, sleep } from 'k6';
import { createOptions, THINK_TIME_SECONDS } from '../../config/config.js';
import { listProducts } from '../../helpers/products.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export default function () {
  const response = listProducts();
  const body = parseJsonSafe(response);

  check(response, {
    'GET /api/products retorna status 200': (r) => r.status === 200,
    'GET /api/products retorna lista de produtos': () =>
      body !== null && Array.isArray(body.products) && typeof body.total === 'number',
  });

  sleep(THINK_TIME_SECONDS);
}
