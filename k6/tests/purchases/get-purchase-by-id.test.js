import { check, sleep } from 'k6';
import { createOptions, THINK_TIME_SECONDS } from '../../config/config.js';
import { authenticate } from '../../helpers/auth.helper.js';
import { getOrCreateUserPurchaseId, getPurchaseById } from '../../helpers/purchases.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export function setup() {
  const { token } = authenticate();
  const purchaseId = getOrCreateUserPurchaseId(token);
  return { token, purchaseId };
}

export default function (data) {
  const response = getPurchaseById(data.token, data.purchaseId);
  const body = parseJsonSafe(response);

  check(response, {
    'GET /api/purchases/{id} retorna status 200': (r) => r.status === 200,
    'GET /api/purchases/{id} retorna a compra consultada': () =>
      body !== null && body.purchase && body.purchase.id === data.purchaseId,
  });

  sleep(THINK_TIME_SECONDS);
}
