const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('MODEL');

class User {
  constructor({ id, name, email, passwordHash, createdAt = new Date().toISOString() }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.createdAt = createdAt;

    log.debug('model.user.instantiated', 'Entidade User instanciada.', {
      userId: this.id,
      email: this.email,
    });
  }

  toPublicJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      createdAt: this.createdAt,
    };
  }
}

module.exports = User;
