const { database } = require('./inMemoryDatabase');
const Purchase = require('../models/Purchase');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('REPOSITORY');

class PurchaseRepository {
  findAll() {
    log.debug('repository.purchase.find_all', 'Consultando todas as compras.', {
      total: database.purchases.length,
    });
    return database.purchases;
  }

  findByUserId(userId) {
    const purchases = database.purchases.filter((p) => p.userId === Number(userId));
    log.debug('repository.purchase.find_by_user', 'Consulta de compras por usuário concluída.', {
      userId: Number(userId),
      total: purchases.length,
    });
    return purchases;
  }

  findById(id) {
    const purchase = database.purchases.find((p) => p.id === Number(id)) || null;
    log.debug('repository.purchase.find_by_id', 'Busca de compra por ID concluída.', {
      purchaseId: Number(id),
      found: Boolean(purchase),
    });
    return purchase;
  }

  create({ userId, items, totalAmount }) {
    const newPurchase = new Purchase({
      id: database.counters.purchaseId++,
      userId: Number(userId),
      items,
      totalAmount,
    });

    database.purchases.push(newPurchase);
    log.info('repository.purchase.created', 'Nova compra persistida em memória.', {
      purchaseId: newPurchase.id,
      userId: newPurchase.userId,
      itemsCount: newPurchase.items.length,
      totalAmount: newPurchase.totalAmount,
    });
    return newPurchase;
  }
}

module.exports = new PurchaseRepository();
