import http from 'k6/http';
import { BASE_URL } from '../config/config.js';
import { buildParams, parseJsonSafe } from './http.helper.js';
import { buildProductPayload } from './data.helper.js';

export function listProducts(tags = {}) {
  return http.get(
    `${BASE_URL}/api/products`,
    buildParams({
      tags: { endpoint: 'GET /api/products', ...tags },
    })
  );
}

export function getProductById(productId, tags = {}) {
  return http.get(
    `${BASE_URL}/api/products/${productId}`,
    buildParams({
      tags: { endpoint: 'GET /api/products/{id}', ...tags },
    })
  );
}

export function createProduct(token, payload = buildProductPayload(), tags = {}) {
  return http.post(
    `${BASE_URL}/api/products`,
    JSON.stringify(payload),
    buildParams({
      token,
      json: true,
      tags: { endpoint: 'POST /api/products', ...tags },
    })
  );
}

export function createHighStockProduct(token, stock = 1000000) {
  const payload = buildProductPayload({
    name: `Produto Perf Estoque ${Date.now()}_${Math.floor(Math.random() * 100000)}`,
    stock,
  });

  const response = createProduct(token, payload, { phase: 'setup' });
  const body = parseJsonSafe(response);

  if (response.status !== 201 || !body || !body.product || !body.product.id) {
    throw new Error(
      `Falha ao criar produto no setup (status ${response.status}): ${response.body}`
    );
  }

  return body.product;
}
