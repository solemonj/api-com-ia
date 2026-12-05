import { check, sleep } from 'k6';
import { createOptions, DEFAULT_USER, THINK_TIME_SECONDS } from '../../config/config.js';
import { loginUser } from '../../helpers/auth.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export default function () {
  const response = loginUser(DEFAULT_USER);
  const body = parseJsonSafe(response);

  check(response, {
    'POST /api/auth/login retorna status 200': (r) => r.status === 200,
    'POST /api/auth/login retorna token JWT': () =>
      body !== null && typeof body.token === 'string' && body.token.length > 0,
    'POST /api/auth/login retorna tokenType Bearer': () =>
      body !== null && body.tokenType === 'Bearer',
  });

  sleep(THINK_TIME_SECONDS);
}
