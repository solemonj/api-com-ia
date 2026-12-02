const productRepository = require('../repositories/productRepository');
const AppError = require('../models/AppError');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('SERVICE');

class ProductService {
  listProducts() {
    log.info('service.product.list', 'Listando produtos disponíveis.');
    return productRepository.findAll().map((product) => product.toJSON());
  }

  getProductById(id) {
    log.debug('service.product.get_by_id', 'Buscando produto por ID.', { id });

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      log.warn('service.product.invalid_id', 'ID de produto inválido informado.', { id });
      throw new AppError('ID do produto inválido.', 400);
    }

    const product = productRepository.findById(numericId);
    if (!product) {
      log.warn('service.product.not_found', 'Produto não encontrado.', { productId: numericId });
      throw new AppError('Produto não encontrado.', 404);
    }

    return product.toJSON();
  }

  createProduct({ name, description = '', price, stock }) {
    log.info('service.product.create_started', 'Processando cadastro de produto.', {
      name,
      price,
      stock,
    });

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      log.warn('service.product.invalid_name', 'Nome de produto inválido.', { name });
      throw new AppError('O nome do produto é obrigatório e deve ter pelo menos 2 caracteres.', 400);
    }

    if (description !== undefined && typeof description !== 'string') {
      log.warn('service.product.invalid_description', 'Descrição de produto inválida.');
      throw new AppError('A descrição do produto deve ser um texto.', 400);
    }

    const numericPrice = Number(price);
    if (price === undefined || price === null || Number.isNaN(numericPrice) || numericPrice <= 0) {
      log.warn('service.product.invalid_price', 'Preço de produto inválido.', { price });
      throw new AppError('O preço do produto é obrigatório e deve ser maior que zero.', 400);
    }

    let resolvedStock = 100;
    if (stock !== undefined && stock !== null) {
      const numericStock = Number(stock);
      if (!Number.isInteger(numericStock) || numericStock < 0) {
        log.warn('service.product.invalid_stock', 'Estoque de produto inválido.', { stock });
        throw new AppError('O estoque deve ser um número inteiro maior ou igual a zero.', 400);
      }
      resolvedStock = numericStock;
    }

    const existingProduct = productRepository.findByName(name);
    if (existingProduct) {
      log.warn('service.product.conflict', 'Tentativa de cadastro de produto duplicado.', { name });
      throw new AppError('Já existe um produto cadastrado com este nome.', 409);
    }

    const createdProduct = productRepository.create({
      name,
      description,
      price: numericPrice,
      stock: resolvedStock,
    });

    log.info('service.product.create_completed', 'Produto cadastrado com sucesso.', {
      productId: createdProduct.id,
      name: createdProduct.name,
    });

    return createdProduct.toJSON();
  }
}

module.exports = new ProductService();
