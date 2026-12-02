const express = require('express');
const purchaseService = require('../services/purchaseService');
const authMiddleware = require('../middlewares/authMiddleware');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('CONTROLLER');
const router = express.Router();

router.post('/purchases', authMiddleware, (req, res, next) => {
  try {
    const { items } = req.body || {};
    log.info('controller.purchase.create_request', 'Requisição recebida para realização de compra.', {
      userId: req.user.id,
      itemsCount: Array.isArray(items) ? items.length : 0,
    });

    const purchase = purchaseService.createPurchase(req.user.id, { items });

    log.info('controller.purchase.create_success', 'Resposta 201 enviada para compra realizada.', {
      purchaseId: purchase.id,
      userId: req.user.id,
      totalAmount: purchase.totalAmount,
    });
    return res.status(201).json({
      message: 'Compra realizada com sucesso.',
      purchase,
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/purchases', authMiddleware, (req, res, next) => {
  try {
    log.info('controller.purchase.list_request', 'Requisição recebida para listar compras do usuário.', {
      userId: req.user.id,
    });
    const purchases = purchaseService.listUserPurchases(req.user.id);
    return res.status(200).json({
      total: purchases.length,
      purchases,
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/purchases/:id', authMiddleware, (req, res, next) => {
  try {
    log.info('controller.purchase.get_request', 'Requisição recebida para consultar compra por ID.', {
      userId: req.user.id,
      purchaseId: req.params.id,
    });
    const purchase = purchaseService.getPurchaseById(req.user.id, req.params.id);
    return res.status(200).json({ purchase });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
