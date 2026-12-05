import { check, sleep } from 'k6';
import { createOptions, THINK_TIME_SECONDS } from '../../config/config.js';
import { registerUser } from '../../helpers/auth.helper.js';
import { buildRegisterPayload } from '../../helpers/data.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export default function () {
  const payload = buildRegisterPayload();
  const response = registerUser(payload);
  const body = parseJsonSafe(response);

  check(response, {
    'POST /api/auth/register retorna status 201': (r) => r.status === 201,
    'POST /api/auth/register retorna usuário criado': () =>
      body !== null && body.user && typeof body.user.id === 'number',
    'POST /api/auth/register preserva e-mail informado': () =>
      body !== null && body.user && body.user.email === payload.email,
  });

  sleep(THINK_TIME_SECONDS);
}
