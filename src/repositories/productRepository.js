const { database } = require('./inMemoryDatabase');
const Product = require('../models/Product');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('REPOSITORY');

class ProductRepository {
  findAll() {
    log.debug('repository.product.find_all', 'Consultando todos os produtos.', {
      total: database.products.length,
    });
    return database.products;
  }

  findById(id) {
    const product = database.products.find((p) => p.id === Number(id)) || null;
    log.debug('repository.product.find_by_id', 'Busca de produto por ID concluída.', {
      productId: Number(id),
      found: Boolean(product),
    });
    return product;
  }

  findByName(name) {
    const normalized = String(name).trim().toLowerCase();
    const product = database.products.find((p) => p.name.toLowerCase() === normalized) || null;
    log.debug('repository.product.find_by_name', 'Busca de produto por nome concluída.', {
      name: normalized,
      found: Boolean(product),
    });
    return product;
  }

  create({ name, description, price, stock }) {
    const newProduct = new Product({
      id: database.counters.productId++,
      name: name.trim(),
      description: description ? description.trim() : '',
      price: Number(Number(price).toFixed(2)),
      stock: Number(stock),
    });

    database.products.push(newProduct);
    log.info('repository.product.created', 'Novo produto persistido em memória.', {
      productId: newProduct.id,
      name: newProduct.name,
      price: newProduct.price,
      stock: newProduct.stock,
    });
    return newProduct;
  }

  updateStock(id, newStock) {
    const product = this.findById(id);
    if (!product) {
      log.warn('repository.product.update_stock_not_found', 'Produto não encontrado ao atualizar estoque.', {
        productId: Number(id),
      });
      return null;
    }

    const previousStock = product.stock;
    product.stock = Number(newStock);
    log.info('repository.product.stock_updated', 'Estoque de produto atualizado em memória.', {
      productId: product.id,
      previousStock,
      newStock: product.stock,
    });
    return product;
  }
}

module.exports = new ProductRepository();
