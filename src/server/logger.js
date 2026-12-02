const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { AsyncLocalStorage } = require('async_hooks');

const LOG_LEVELS = {
  DEBUG: 10,
  INFO: 20,
  WARN: 30,
  ERROR: 40,
};

const SENSITIVE_KEYS = new Set([
  'password',
  'passwordhash',
  'token',
  'authorization',
  'secret',
  'jwt_secret',
]);

const requestContext = new AsyncLocalStorage();

const configuredLevel = String(process.env.LOG_LEVEL || 'DEBUG').toUpperCase();
const activeLevelValue = LOG_LEVELS[configuredLevel] || LOG_LEVELS.DEBUG;
const logToFile = String(process.env.LOG_TO_FILE || 'true').toLowerCase() !== 'false';
const logDir = path.resolve(__dirname, '../../logs');
const logFilePath = path.join(logDir, 'application.log');

function sanitizeValue(value, depth = 0) {
  if (depth > 4) {
    return '[MaxDepth]';
  }

  if (value === null || value === undefined) {
    return value;
  }

  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      statusCode: value.statusCode,
      stack: value.stack,
    };
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item, depth + 1));
  }

  if (typeof value === 'object') {
    const sanitized = {};
    for (const [key, val] of Object.entries(value)) {
      if (SENSITIVE_KEYS.has(key.toLowerCase())) {
        sanitized[key] = '[REDACTED]';
      } else {
        sanitized[key] = sanitizeValue(val, depth + 1);
      }
    }
    return sanitized;
  }

  return value;
}

function appendToLogFile(entry) {
  if (!logToFile) {
    return;
  }

  try {
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    fs.appendFileSync(logFilePath, `${JSON.stringify(entry)}\n`, 'utf8');
  } catch (err) {
    console.error('[SERVER] Falha ao gravar arquivo de log:', err.message);
  }
}

function writeLog(level, layer, event, message, data = null) {
  const levelValue = LOG_LEVELS[level] || LOG_LEVELS.INFO;
  if (levelValue < activeLevelValue) {
    return;
  }

  const store = requestContext.getStore();
  const requestId = store ? store.requestId : 'system';
  const timestamp = new Date().toISOString();
  const sanitizedData = data !== null && data !== undefined ? sanitizeValue(data) : undefined;

  const entry = {
    timestamp,
    level,
    layer,
    requestId,
    event,
    message,
    ...(sanitizedData !== undefined ? { data: sanitizedData } : {}),
  };

  const dataSuffix = sanitizedData !== undefined ? ` | ${JSON.stringify(sanitizedData)}` : '';
  const formattedLine = `[${timestamp}] [${level}] [${layer}] [${requestId}] (${event}) ${message}${dataSuffix}`;

  if (level === 'ERROR') {
    console.error(formattedLine);
  } else if (level === 'WARN') {
    console.warn(formattedLine);
  } else {
    console.log(formattedLine);
  }

  appendToLogFile(entry);
}

function createLayerLogger(layer) {
  const normalizedLayer = String(layer).toUpperCase();
  return {
    debug: (event, message, data) => writeLog('DEBUG', normalizedLayer, event, message, data),
    info: (event, message, data) => writeLog('INFO', normalizedLayer, event, message, data),
    warn: (event, message, data) => writeLog('WARN', normalizedLayer, event, message, data),
    error: (event, message, data) => writeLog('ERROR', normalizedLayer, event, message, data),
  };
}

function runWithRequestContext(fn) {
  const requestId = `req_${crypto.randomBytes(4).toString('hex')}`;
  return requestContext.run({ requestId }, () => fn(requestId));
}

function getCurrentRequestId() {
  const store = requestContext.getStore();
  return store ? store.requestId : 'system';
}

module.exports = {
  createLayerLogger,
  runWithRequestContext,
  getCurrentRequestId,
  logFilePath,
};
