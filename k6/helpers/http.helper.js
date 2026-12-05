export function buildHeaders({ token = null, json = false } = {}) {
  const headers = {};

  if (json) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export function buildParams({ token = null, json = false, tags = {} } = {}) {
  return {
    headers: buildHeaders({ token, json }),
    tags,
  };
}

export function parseJsonSafe(response) {
  try {
    return response.json();
  } catch (_) {
    return null;
  }
}
