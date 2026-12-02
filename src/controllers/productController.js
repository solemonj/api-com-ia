const express = require('express');
const productService = require('../services/productService');
const authMiddleware = require('../middlewares/authMiddleware');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('CONTROLLER');
const router = express.Router();

router.get('/products', (req, res, next) => {
  try {
    log.info('controller.product.list_request', 'Requisição recebida para listar produtos.');
    const products = productService.listProducts();
    return res.status(200).json({
      total: products.length,
      products,
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/products/:id', (req, res, next) => {
  try {
    log.info('controller.product.get_request', 'Requisição recebida para consultar produto por ID.', {
      productId: req.params.id,
    });
    const product = productService.getProductById(req.params.id);
    return res.status(200).json({ product });
  } catch (error) {
    return next(error);
  }
});

router.post('/products', authMiddleware, (req, res, next) => {
  try {
    const { name, description, price, stock } = req.body || {};
    log.info('controller.product.create_request', 'Requisição recebida para cadastro de produto.', {
      userId: req.user.id,
      name,
    });

    const product = productService.createProduct({ name, description, price, stock });

    log.info('controller.product.create_success', 'Resposta 201 enviada para cadastro de produto.', {
      productId: product.id,
    });
    return res.status(201).json({
      message: 'Produto cadastrado com sucesso.',
      product,
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
