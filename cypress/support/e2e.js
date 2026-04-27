import './commands';
import 'cypress-plugin-api';

let testInfo = {
  testId: '',
  tipoTeste: '',
  suite: '',
  testName: '',
  baseUrl: '',
  apiUrl: '',
  usuario: '',
  senha: ''
};

before(function() {
  testInfo.baseUrl = Cypress.env('baseUrl') || 'http://localhost:3000';
  testInfo.apiUrl = Cypress.env('apiUrl') || 'https://serverest.dev';
});

beforeEach(function() {
  const testCase = this.currentTest;
  
  testInfo.testId = `TC-${Date.now()}`;
  testInfo.suite = testCase.parent.title || 'N/A';
  testInfo.testName = testCase.title || 'N/A';
});

Cypress.Commands.add('setTestUser', (usuario, senha) => {
  testInfo.usuario = usuario;
  testInfo.senha = senha;
});