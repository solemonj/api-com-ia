import http from 'k6/http';
import { BASE_URL, DEFAULT_USER } from '../config/config.js';
import { buildParams, parseJsonSafe } from './http.helper.js';

export function registerUser(payload, tags = {}) {
  return http.post(
    `${BASE_URL}/api/auth/register`,
    JSON.stringify(payload),
    buildParams({
      json: true,
      tags: { endpoint: 'POST /api/auth/register', ...tags },
    })
  );
}

export function loginUser(
  { email = DEFAULT_USER.email, password = DEFAULT_USER.password } = {},
  tags = {}
) {
  return http.post(
    `${BASE_URL}/api/auth/login`,
    JSON.stringify({ email, password }),
    buildParams({
      json: true,
      tags: { endpoint: 'POST /api/auth/login', ...tags },
    })
  );
}

export function authenticate(credentials = DEFAULT_USER) {
  const response = loginUser(credentials, { phase: 'setup' });
  const body = parseJsonSafe(response);

  if (response.status !== 200 || !body || !body.token) {
    throw new Error(
      `Falha ao autenticar no setup (status ${response.status}): ${response.body}`
    );
  }

  return {
    token: body.token,
    user: body.user,
    response,
  };
}

export function getAuthenticatedUser(token, tags = {}) {
  return http.get(
    `${BASE_URL}/api/auth/me`,
    buildParams({
      token,
      tags: { endpoint: 'GET /api/auth/me', ...tags },
    })
  );
}
