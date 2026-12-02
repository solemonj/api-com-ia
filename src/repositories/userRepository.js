const { database } = require('./inMemoryDatabase');
const User = require('../models/User');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('REPOSITORY');

class UserRepository {
  findAll() {
    log.debug('repository.user.find_all', 'Consultando todos os usuários.', {
      total: database.users.length,
    });
    return database.users;
  }

  findById(id) {
    const user = database.users.find((u) => u.id === Number(id)) || null;
    log.debug('repository.user.find_by_id', 'Busca de usuário por ID concluída.', {
      userId: Number(id),
      found: Boolean(user),
    });
    return user;
  }

  findByEmail(email) {
    const normalized = String(email).trim().toLowerCase();
    const user = database.users.find((u) => u.email.toLowerCase() === normalized) || null;
    log.debug('repository.user.find_by_email', 'Busca de usuário por e-mail concluída.', {
      email: normalized,
      found: Boolean(user),
    });
    return user;
  }

  create({ name, email, passwordHash }) {
    const newUser = new User({
      id: database.counters.userId++,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash,
    });

    database.users.push(newUser);
    log.info('repository.user.created', 'Novo usuário persistido em memória.', {
      userId: newUser.id,
      email: newUser.email,
    });
    return newUser;
  }
}

module.exports = new UserRepository();
