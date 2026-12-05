export const BASE_URL = __ENV.API_BASE_URL || 'http://localhost:3000';

export const DEFAULT_USER = {
  email: __ENV.TEST_USER_EMAIL || 'ana.silva@email.com',
  password: __ENV.TEST_USER_PASSWORD || 'Senha@123',
};

export const NEW_USER_PASSWORD = __ENV.TEST_NEW_USER_PASSWORD || 'Senha@123';

export const THINK_TIME_SECONDS = Number(__ENV.K6_SLEEP_SECONDS || 1);

export const DEFAULT_STAGES = [
  { duration: '5s', target: 50 },  // Ramp-up de 5s até 50 usuários virtuais simultâneos
  { duration: '10s', target: 50 }, // Sustentação com 50 usuários virtuais simultâneos
  { duration: '5s', target: 0 },   // Ramp-down gradual
];

export const DEFAULT_THRESHOLDS = {
  http_req_duration: ['p(95)<200'],
  http_req_failed: ['rate<0.01'],
  checks: ['rate==1.0'],
};

export function createOptions(overrides = {}) {
  const { thresholds: customThresholds, ...rest } = overrides;

  return {
    stages: DEFAULT_STAGES,
    ...rest,
    thresholds: {
      ...DEFAULT_THRESHOLDS,
      ...(customThresholds || {}),
    },
  };
}
