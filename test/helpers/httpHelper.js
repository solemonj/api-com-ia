const request = require('supertest');
const { API_BASE_URL } = require('./envHelper');

function apiClient() {
  return request(API_BASE_URL);
}

module.exports = {
  apiClient,
  API_BASE_URL,
};
