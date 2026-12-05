import { check, sleep } from 'k6';
import { createOptions, THINK_TIME_SECONDS } from '../../config/config.js';
import { authenticate } from '../../helpers/auth.helper.js';
import { listPurchases } from '../../helpers/purchases.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export function setup() {
  const { token } = authenticate();
  return { token };
}

export default function (data) {
  const response = listPurchases(data.token);
  const body = parseJsonSafe(response);

  check(response, {
    'GET /api/purchases retorna status 200': (r) => r.status === 200,
    'GET /api/purchases retorna lista de compras': () =>
      body !== null && Array.isArray(body.purchases) && typeof body.total === 'number',
  });

  sleep(THINK_TIME_SECONDS);
}
