import { check, sleep } from 'k6';
import { createOptions, THINK_TIME_SECONDS } from '../../config/config.js';
import { getHealth } from '../../helpers/health.helper.js';
import { parseJsonSafe } from '../../helpers/http.helper.js';

export const options = createOptions();

export default function () {
  const response = getHealth();
  const body = parseJsonSafe(response);

  check(response, {
    'GET /api/health retorna status 200': (r) => r.status === 200,
    'GET /api/health retorna status ok': () => body !== null && body.status === 'ok',
    'GET /api/health retorna timestamp': () => body !== null && typeof body.timestamp === 'string',
  });

  sleep(THINK_TIME_SECONDS);
}
