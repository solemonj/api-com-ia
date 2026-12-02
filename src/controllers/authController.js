const express = require('express');
const authService = require('../services/authService');
const authMiddleware = require('../middlewares/authMiddleware');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('CONTROLLER');
const router = express.Router();

router.post('/auth/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    log.info('controller.auth.register_request', 'Requisição recebida para cadastro de usuário.', { email });

    const user = await authService.register({ name, email, password });

    log.info('controller.auth.register_success', 'Resposta 201 enviada para cadastro de usuário.', {
      userId: user.id,
    });
    return res.status(201).json({
      message: 'Usuário cadastrado com sucesso.',
      user,
    });
  } catch (error) {
    return next(error);
  }
});

router.post('/auth/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    log.info('controller.auth.login_request', 'Requisição recebida para login de usuário.', { email });

    const authData = await authService.login({ email, password });

    log.info('controller.auth.login_success', 'Resposta 200 enviada para login de usuário.', {
      userId: authData.user.id,
    });
    return res.status(200).json({
      message: 'Login realizado com sucesso.',
      ...authData,
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/auth/me', authMiddleware, (req, res, next) => {
  try {
    log.info('controller.auth.me_request', 'Consultando dados do usuário autenticado.', {
      userId: req.user.id,
    });
    const user = authService.getProfile(req.user.id);
    return res.status(200).json({ user });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
