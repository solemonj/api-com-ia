const { expect } = require('chai');
const { apiClient } = require('./httpHelper');
const { TEST_USER_EMAIL, TEST_USER_PASSWORD } = require('./envHelper');

async function login({ email = TEST_USER_EMAIL, password = TEST_USER_PASSWORD } = {}) {
  const response = await apiClient()
    .post('/api/auth/login')
    .set('Content-Type', 'application/json')
    .send({ email, password });

  expect(response.status, 'Login auxiliar deveria retornar status 200').to.equal(200);
  expect(response.body).to.have.property('token').that.is.a('string').and.not.empty;

  return {
    token: response.body.token,
    user: response.body.user,
    response,
  };
}

function bearerHeader(token) {
  return `Bearer ${token}`;
}

module.exports = {
  login,
  bearerHeader,
};
