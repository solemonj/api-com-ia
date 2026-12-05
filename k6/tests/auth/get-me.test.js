import { check, sleep } from 'k6';
import { createOptions, THINK_TIME_SECONDS } from '../../config/config.js';
import { authenticate, getAuthenticatedUser } from '../../helpers/auth.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export function setup() {
  const { token, user } = authenticate();
  return { token, userId: user.id };
}

export default function (data) {
  const response = getAuthenticatedUser(data.token);
  const body = parseJsonSafe(response);

  check(response, {
    'GET /api/auth/me retorna status 200': (r) => r.status === 200,
    'GET /api/auth/me retorna dados do usuário autenticado': () =>
      body !== null && body.user && body.user.id === data.userId,
  });

  sleep(THINK_TIME_SECONDS);
}
