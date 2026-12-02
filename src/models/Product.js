const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('MODEL');

class Product {
  constructor({ id, name, description = '', price, stock = 0, createdAt = new Date().toISOString() }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.price = Number(price);
    this.stock = Number(stock);
    this.createdAt = createdAt;

    log.debug('model.product.instantiated', 'Entidade Product instanciada.', {
      productId: this.id,
      name: this.name,
      price: this.price,
      stock: this.stock,
    });
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      price: this.price,
      stock: this.stock,
      createdAt: this.createdAt,
    };
  }
}

module.exports = Product;
