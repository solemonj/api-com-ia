import http from 'k6/http';
import { BASE_URL } from '../config/config.js';
import { buildParams, parseJsonSafe } from './http.helper.js';

export function createPurchase(token, payload, tags = {}) {
  return http.post(
    `${BASE_URL}/api/purchases`,
    JSON.stringify(payload),
    buildParams({
      token,
      json: true,
      tags: { endpoint: 'POST /api/purchases', ...tags },
    })
  );
}

export function listPurchases(token, tags = {}) {
  return http.get(
    `${BASE_URL}/api/purchases`,
    buildParams({
      token,
      tags: { endpoint: 'GET /api/purchases', ...tags },
    })
  );
}

export function getPurchaseById(token, purchaseId, tags = {}) {
  return http.get(
    `${BASE_URL}/api/purchases/${purchaseId}`,
    buildParams({
      token,
      tags: { endpoint: 'GET /api/purchases/{id}', ...tags },
    })
  );
}

export function getOrCreateUserPurchaseId(token, fallbackProductId = 1) {
  const listRes = listPurchases(token, { phase: 'setup' });
  const listBody = parseJsonSafe(listRes);

  if (listRes.status === 200 && listBody && Array.isArray(listBody.purchases) && listBody.purchases.length > 0) {
    return listBody.purchases[0].id;
  }

  const createRes = createPurchase(
    token,
    { items: [{ productId: fallbackProductId, quantity: 1 }] },
    { phase: 'setup' }
  );
  const createBody = parseJsonSafe(createRes);

  if (createRes.status !== 201 || !createBody || !createBody.purchase || !createBody.purchase.id) {
    throw new Error(
      `Falha ao obter/criar compra no setup (status ${createRes.status}): ${createRes.body}`
    );
  }

  return createBody.purchase.id;
}
