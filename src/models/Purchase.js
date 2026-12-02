const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('MODEL');

class Purchase {
  constructor({
    id,
    userId,
    items,
    totalAmount,
    status = 'CONFIRMED',
    createdAt = new Date().toISOString(),
  }) {
    this.id = id;
    this.userId = userId;
    this.items = items;
    this.totalAmount = Number(totalAmount.toFixed(2));
    this.status = status;
    this.createdAt = createdAt;

    log.debug('model.purchase.instantiated', 'Entidade Purchase instanciada.', {
      purchaseId: this.id,
      userId: this.userId,
      itemsCount: Array.isArray(this.items) ? this.items.length : 0,
      totalAmount: this.totalAmount,
      status: this.status,
    });
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      items: this.items,
      totalAmount: this.totalAmount,
      status: this.status,
      createdAt: this.createdAt,
    };
  }
}

module.exports = Purchase;
