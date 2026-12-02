const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');
const AppError = require('../models/AppError');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('SERVICE');

const JWT_SECRET = process.env.JWT_SECRET || 'chave-secreta-super-segura-api-compras';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2h';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class AuthService {
  async register({ name, email, password }) {
    log.info('service.auth.register_started', 'Processando cadastro de usuário.', { email });

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      log.warn('service.auth.register_invalid_name', 'Falha de validação: nome inválido.', { email });
      throw new AppError('O nome é obrigatório e deve ter pelo menos 2 caracteres.', 400);
    }

    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      log.warn('service.auth.register_invalid_email', 'Falha de validação: e-mail inválido.', { email });
      throw new AppError('Informe um endereço de e-mail válido.', 400);
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
      log.warn('service.auth.register_invalid_password', 'Falha de validação: senha abaixo do tamanho mínimo.', { email });
      throw new AppError('A senha é obrigatória e deve ter pelo menos 6 caracteres.', 400);
    }

    const existingUser = userRepository.findByEmail(email);
    if (existingUser) {
      log.warn('service.auth.register_conflict', 'Tentativa de cadastro com e-mail já existente.', { email });
      throw new AppError('Já existe um usuário cadastrado com este e-mail.', 409);
    }

    const passwordHash = await bcrypt.hash(password, 8);
    const createdUser = userRepository.create({
      name,
      email,
      passwordHash,
    });

    log.info('service.auth.register_completed', 'Cadastro de usuário concluído.', {
      userId: createdUser.id,
      email: createdUser.email,
    });

    return createdUser.toPublicJSON();
  }

  async login({ email, password }) {
    log.info('service.auth.login_started', 'Processando autenticação de usuário.', { email });

    if (!email || !password) {
      log.warn('service.auth.login_missing_fields', 'Credenciais obrigatórias ausentes no login.', { email });
      throw new AppError('E-mail e senha são obrigatórios.', 400);
    }

    const user = userRepository.findByEmail(email);
    if (!user) {
      log.warn('service.auth.login_user_not_found', 'Tentativa de login com e-mail não cadastrado.', { email });
      throw new AppError('E-mail ou senha inválidos.', 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      log.warn('service.auth.login_invalid_password', 'Senha inválida informada no login.', {
        userId: user.id,
        email: user.email,
      });
      throw new AppError('E-mail ou senha inválidos.', 401);
    }

    const token = jwt.sign(
      {
        sub: user.id,
        name: user.name,
        email: user.email,
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    log.info('service.auth.login_completed', 'Autenticação concluída e token JWT gerado.', {
      userId: user.id,
      email: user.email,
      expiresIn: JWT_EXPIRES_IN,
    });

    return {
      token,
      tokenType: 'Bearer',
      expiresIn: JWT_EXPIRES_IN,
      user: user.toPublicJSON(),
    };
  }

  getProfile(userId) {
    log.debug('service.auth.get_profile', 'Buscando perfil do usuário autenticado.', { userId });

    const user = userRepository.findById(userId);
    if (!user) {
      log.warn('service.auth.profile_not_found', 'Perfil de usuário não encontrado.', { userId });
      throw new AppError('Usuário não encontrado.', 404);
    }

    return user.toPublicJSON();
  }
}

module.exports = new AuthService();
module.exports.JWT_SECRET = JWT_SECRET;
