import { check, sleep } from 'k6';
import { createOptions, THINK_TIME_SECONDS } from '../../config/config.js';
import { authenticate } from '../../helpers/auth.helper.js';
import { createHighStockProduct } from '../../helpers/products.helper.js';
import { createPurchase } from '../../helpers/purchases.helper.js';
import { buildPurchasePayload } from '../../helpers/data.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export function setup() {
  const { token } = authenticate();
  const product = createHighStockProduct(token, 1000000);
  return { token, productId: product.id };
}

export default function (data) {
  const payload = buildPurchasePayload(data.productId, 1);
  const response = createPurchase(data.token, payload);
  const body = parseJsonSafe(response);

  check(response, {
    'POST /api/purchases retorna status 201': (r) => r.status === 201,
    'POST /api/purchases retorna compra criada': () =>
      body !== null && body.purchase && typeof body.purchase.id === 'number',
    'POST /api/purchases retorna status CONFIRMED': () =>
      body !== null && body.purchase && body.purchase.status === 'CONFIRMED',
  });

  sleep(THINK_TIME_SECONDS);
}
