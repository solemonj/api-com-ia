require('dotenv').config();
const { createLayerLogger, logFilePath } = require('./logger');
const app = require('./app');

const log = createLayerLogger('SERVER');
const PORT = Number(process.env.PORT) || 3000;

process.on('unhandledRejection', (reason) => {
  log.error('server.process.unhandled_rejection', 'Promise rejeitada não tratada capturada no processo.', {
    error: reason,
  });
});

process.on('uncaughtException', (error) => {
  log.error('server.process.uncaught_exception', 'Exceção não capturada no processo.', {
    error,
  });
  process.exit(1);
});

app.listen(PORT, () => {
  log.info('server.http.listening', `Servidor HTTP iniciado na porta ${PORT}.`, {
    baseUrl: `http://localhost:${PORT}/api`,
    swaggerUrl: `http://localhost:${PORT}/api-docs`,
    logFile: logFilePath,
  });
});
