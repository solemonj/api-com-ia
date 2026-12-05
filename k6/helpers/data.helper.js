import { NEW_USER_PASSWORD } from '../config/config.js';

export function uniqueSuffix() {
  const vu = typeof __VU !== 'undefined' ? __VU : 0;
  const iter = typeof __ITER !== 'undefined' ? __ITER : 0;
  const random = Math.floor(Math.random() * 1000000);
  return `${Date.now()}_${vu}_${iter}_${random}`;
}

export function buildRegisterPayload(overrides = {}) {
  const suffix = uniqueSuffix();
  return {
    name: `Usuario Perf ${suffix}`,
    email: `perf.user.${suffix}@email.com`,
    password: NEW_USER_PASSWORD,
    ...overrides,
  };
}

export function buildProductPayload(overrides = {}) {
  const suffix = uniqueSuffix();
  return {
    name: `Produto Perf ${suffix}`,
    description: 'Produto criado durante teste de performance k6',
    price: 25.9,
    stock: 100,
    ...overrides,
  };
}

export function buildPurchasePayload(productId, quantity = 1) {
  return {
    items: [
      {
        productId,
        quantity,
      },
    ],
  };
}
