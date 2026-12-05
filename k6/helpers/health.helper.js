import http from 'k6/http';
import { BASE_URL } from '../config/config.js';
import { buildParams } from './http.helper.js';

export function getHealth(tags = {}) {
  return http.get(
    `${BASE_URL}/api/health`,
    buildParams({
      tags: { endpoint: 'GET /api/health', ...tags },
    })
  );
}
