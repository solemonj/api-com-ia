const { createLayerLogger, runWithRequestContext } = require('../server/logger');

const log = createLayerLogger('MIDDLEWARE');

function requestLoggerMiddleware(req, res, next) {
  return runWithRequestContext((requestId) => {
    const startTime = Date.now();
    res.setHeader('X-Request-Id', requestId);

    log.info('http.request.received', `Requisição recebida: ${req.method} ${req.originalUrl}`, {
      method: req.method,
      path: req.originalUrl,
      ip: req.ip,
    });

    res.on('finish', () => {
      const durationMs = Date.now() - startTime;
      const level = res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info';

      log[level](
        'http.request.completed',
        `Resposta enviada: ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)`,
        {
          method: req.method,
          path: req.originalUrl,
          statusCode: res.statusCode,
          durationMs,
        }
      );
    });

    return next();
  });
}

module.exports = requestLoggerMiddleware;
