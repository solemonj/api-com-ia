const express = require('express');
const { createLayerLogger } = require('../server/logger');

const log = createLayerLogger('CONTROLLER');
const router = express.Router();

router.get('/health', (req, res) => {
  log.debug('controller.health.check', 'Healthcheck respondido com sucesso.');
  return res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
