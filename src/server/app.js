const path = require('path');
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const { createLayerLogger } = require('./logger');
const requestLoggerMiddleware = require('../middlewares/requestLoggerMiddleware');
const authController = require('../controllers/authController');
const productController = require('../controllers/productController');
const purchaseController = require('../controllers/purchaseController');
const healthController = require('../controllers/healthController');
const { notFoundHandler, errorHandler } = require('../middlewares/errorMiddleware');

const log = createLayerLogger('SERVER');
const swaggerDocument = require(path.resolve(__dirname, '../../swagger.json'));

const app = express();

log.info('server.app.initializing', 'Inicializando middlewares e rotas da aplicação Express.');

app.use(cors());
app.use(express.json());
app.use(requestLoggerMiddleware);

// Rota raiz informativa
app.get('/', (req, res) => {
  log.debug('server.root.accessed', 'Rota raiz informativa acessada.');
  res.status(200).json({
    name: 'API de Controle de Compras',
    version: '1.0.0',
    docs: '/api-docs',
    swaggerJson: '/swagger.json',
    health: '/api/health',
  });
});

// Documentação Swagger
app.get('/swagger.json', (req, res) => {
  log.debug('server.swagger.json_served', 'Especificação swagger.json servida.');
  res.status(200).json(swaggerDocument);
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Controllers (rotas e verbos registrados diretamente em cada controller)
app.use('/api', healthController);
app.use('/api', authController);
app.use('/api', productController);
app.use('/api', purchaseController);

// Tratamento de rotas inexistentes e erros
app.use(notFoundHandler);
app.use(errorHandler);

log.info('server.app.ready', 'Aplicação Express configurada com Swagger e controllers montados.', {
  docsPath: '/api-docs',
  apiPrefix: '/api',
});

module.exports = app;
