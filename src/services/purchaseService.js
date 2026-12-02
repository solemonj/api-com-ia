const productRepository = require('../repositories/productRepository');
const purchaseRepository = require('../repositories/purchaseRepository');
const userRepository = require('../repositories/userRepository');
const AppError = require('../models/AppError');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('SERVICE');

class PurchaseService {
  createPurchase(userId, { items }) {
    log.info('service.purchase.create_started', 'Iniciando processamento de compra.', {
      userId,
      itemsCount: Array.isArray(items) ? items.length : 0,
    });

    const user = userRepository.findById(userId);
    if (!user) {
      log.warn('service.purchase.user_not_found', 'Usuário não encontrado ao realizar compra.', { userId });
      throw new AppError('Usuário não encontrado.', 404);
    }

    if (!Array.isArray(items) || items.length === 0) {
      log.warn('service.purchase.empty_items', 'Tentativa de compra sem itens válidos.', { userId });
      throw new AppError('A compra deve conter uma lista não vazia de itens.', 400);
    }

    const aggregatedQuantities = new Map();

    for (const item of items) {
      if (!item || typeof item !== 'object') {
        log.warn('service.purchase.invalid_item_shape', 'Item da compra em formato inválido.', { userId });
        throw new AppError('Cada item da compra deve ser um objeto com productId e quantity.', 400);
      }

      const productId = Number(item.productId);
      const quantity = Number(item.quantity);

      if (!Number.isInteger(productId) || productId <= 0) {
        log.warn('service.purchase.invalid_product_id', 'productId inválido em item da compra.', {
          userId,
          productId: item.productId,
        });
        throw new AppError('O campo productId deve ser um número inteiro positivo.', 400);
      }

      if (!Number.isInteger(quantity) || quantity <= 0) {
        log.warn('service.purchase.invalid_quantity', 'Quantidade inválida em item da compra.', {
          userId,
          productId,
          quantity: item.quantity,
        });
        throw new AppError('A quantidade (quantity) deve ser um número inteiro maior que zero.', 400);
      }

      const currentQty = aggregatedQuantities.get(productId) || 0;
      aggregatedQuantities.set(productId, currentQty + quantity);
    }

    const validatedProducts = [];
    for (const [productId, totalQuantity] of aggregatedQuantities.entries()) {
      const product = productRepository.findById(productId);
      if (!product) {
        log.warn('service.purchase.product_not_found', 'Produto informado na compra não existe.', {
          userId,
          productId,
        });
        throw new AppError(`Produto com ID ${productId} não encontrado.`, 404);
      }

      if (product.stock < totalQuantity) {
        log.warn('service.purchase.insufficient_stock', 'Estoque insuficiente para concluir a compra.', {
          userId,
          productId: product.id,
          productName: product.name,
          availableStock: product.stock,
          requestedQuantity: totalQuantity,
        });
        throw new AppError(
          `Estoque insuficiente para o produto "${product.name}". Disponível: ${product.stock}, solicitado: ${totalQuantity}.`,
          400
        );
      }

      validatedProducts.push({ product, quantity: totalQuantity });
    }

    const purchaseItems = [];
    let totalAmount = 0;

    for (const { product, quantity } of validatedProducts) {
      productRepository.updateStock(product.id, product.stock - quantity);
      const subtotal = Number((product.price * quantity).toFixed(2));
      totalAmount += subtotal;

      purchaseItems.push({
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity,
        subtotal,
      });
    }

    const purchase = purchaseRepository.create({
      userId: user.id,
      items: purchaseItems,
      totalAmount: Number(totalAmount.toFixed(2)),
    });

    log.info('service.purchase.create_completed', 'Compra concluída com sucesso.', {
      purchaseId: purchase.id,
      userId: user.id,
      itemsCount: purchaseItems.length,
      totalAmount: purchase.totalAmount,
    });

    return purchase.toJSON();
  }

  listUserPurchases(userId) {
    log.info('service.purchase.list_user_purchases', 'Listando compras do usuário.', { userId });
    return purchaseRepository.findByUserId(userId).map((purchase) => purchase.toJSON());
  }

  getPurchaseById(userId, purchaseId) {
    log.debug('service.purchase.get_by_id', 'Consultando compra por ID.', { userId, purchaseId });

    const numericId = Number(purchaseId);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      log.warn('service.purchase.invalid_id', 'ID de compra inválido informado.', { userId, purchaseId });
      throw new AppError('ID da compra inválido.', 400);
    }

    const purchase = purchaseRepository.findById(numericId);
    if (!purchase) {
      log.warn('service.purchase.not_found', 'Compra não encontrada.', { userId, purchaseId: numericId });
      throw new AppError('Compra não encontrada.', 404);
    }

    if (purchase.userId !== Number(userId)) {
      log.warn('service.purchase.forbidden', 'Tentativa de acesso à compra de outro usuário.', {
        requesterUserId: userId,
        ownerUserId: purchase.userId,
        purchaseId: purchase.id,
      });
      throw new AppError('Você não tem permissão para visualizar esta compra.', 403);
    }

    return purchase.toJSON();
  }
}

module.exports = new PurchaseService();
