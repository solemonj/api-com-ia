const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../services/authService');
const userRepository = require('../repositories/userRepository');
const AppError = require('../models/AppError');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('MIDDLEWARE');

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    log.warn('middleware.auth.token_missing', 'Requisição sem cabeçalho Authorization Bearer.', {
      method: req.method,
      path: req.originalUrl,
    });
    return next(new AppError('Token de autenticação não fornecido. Utilize "Bearer <token>".', 401));
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    log.warn('middleware.auth.token_empty', 'Token Bearer vazio.', {
      method: req.method,
      path: req.originalUrl,
    });
    return next(new AppError('Token de autenticação inválido.', 401));
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = userRepository.findById(payload.sub);

    if (!user) {
      log.warn('middleware.auth.user_not_found', 'Usuário do token não encontrado no banco em memória.', {
        tokenSubject: payload.sub,
      });
      return next(new AppError('Usuário associado ao token não existe mais.', 401));
    }

    req.user = user.toPublicJSON();
    log.info('middleware.auth.verified', 'Token JWT validado com sucesso.', {
      userId: req.user.id,
      method: req.method,
      path: req.originalUrl,
    });
    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      log.warn('middleware.auth.token_expired', 'Token JWT expirado.', {
        method: req.method,
        path: req.originalUrl,
      });
      return next(new AppError('Token de autenticação expirado. Faça login novamente.', 401));
    }

    log.warn('middleware.auth.token_invalid', 'Falha ao verificar assinatura ou formato do token JWT.', {
      method: req.method,
      path: req.originalUrl,
      reason: error.message,
    });
    return next(new AppError('Token de autenticação inválido.', 401));
  }
}

module.exports = authMiddleware;
