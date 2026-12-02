const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('MODEL');

class AppError extends Error {
  constructor(message, statusCode = 400, details = null) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;

    log.debug('model.app_error.created', 'Erro de domínio instanciado.', {
      statusCode,
      message,
      hasDetails: Boolean(details),
    });
  }
}

module.exports = AppError;
