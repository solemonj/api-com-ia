const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

function getRequiredEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Variável de ambiente obrigatória "${name}" não definida no arquivo .env.`);
  }
  return value;
}

module.exports = {
  API_BASE_URL: getRequiredEnv('API_BASE_URL'),
  SWAGGER_PATH: path.resolve(__dirname, '../..', getRequiredEnv('SWAGGER_PATH')),
  TEST_USER_EMAIL: getRequiredEnv('TEST_USER_EMAIL'),
  TEST_USER_PASSWORD: getRequiredEnv('TEST_USER_PASSWORD'),
  TEST_NEW_USER_PASSWORD: getRequiredEnv('TEST_NEW_USER_PASSWORD'),
  TEST_INVALID_PASSWORD: getRequiredEnv('TEST_INVALID_PASSWORD'),
};
