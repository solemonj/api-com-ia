const AppError = require('../models/AppError');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('MIDDLEWARE');

function notFoundHandler(req, res, next) {
  log.warn('middleware.error.route_not_found', 'Rota solicitada não existe.', {
    method: req.method,
    path: req.originalUrl,
  });
  return next(new AppError(`Rota não encontrada: ${req.method} ${req.originalUrl}`, 404));
}

function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    const level = err.statusCode >= 500 ? 'error' : 'warn';
    log[level]('middleware.error.app_error', 'Erro de aplicação tratado.', {
      method: req.method,
      path: req.originalUrl,
      statusCode: err.statusCode,
      message: err.message,
      details: err.details || undefined,
    });

    const response = {
      error: err.message,
    };

    if (err.details) {
      response.details = err.details;
    }

    return res.status(err.statusCode).json(response);
  }

  if (err && err.type === 'entity.parse.failed') {
    log.warn('middleware.error.invalid_json', 'JSON malformado recebido no corpo da requisição.', {
      method: req.method,
      path: req.originalUrl,
    });

    return res.status(400).json({
      error: 'Corpo da requisição JSON inválido.',
    });
  }

  log.error('middleware.error.unhandled', 'Erro interno não tratado durante o processamento da requisição.', {
    method: req.method,
    path: req.originalUrl,
    error: err,
  });

  return res.status(500).json({
    error: 'Erro interno do servidor.',
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
