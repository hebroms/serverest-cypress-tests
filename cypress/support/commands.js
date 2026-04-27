import { Routes } from './routes';
import { generateUsuario, generateUsuarioAdmin } from '../factories/usuarioFactory';
import { generateProduto } from '../factories/produtoFactory';
import { LoginElements } from '../elements/LoginElements';

Cypress.Commands.add('criarUsuarioViaApi', ({ nome, email, password, administrador = 'false' }) => {
  return cy.request({
    method: 'POST',
    url: `${Routes.apiUrl()}${Routes.api.usuarios}`,
    body: { nome, email, password, administrador },
    failOnStatusCode: false
  });
});

Cypress.Commands.add('loginViaApi', ({ email, password }) => {
  return cy.request({
    method: 'POST',
    url: `${Routes.apiUrl()}${Routes.api.login}`,
    body: { email, password },
    failOnStatusCode: false
  });
});

Cypress.Commands.add('criarProdutoViaApi', () => {
  const admin = generateUsuarioAdmin();

  return cy.criarUsuarioViaApi(admin).then(() => {
    return cy.loginViaApi({ email: admin.email, password: admin.password }).then((loginResponse) => {
      const produto = generateProduto();
      const token = loginResponse.body.authorization;

      return cy.request({
        method: 'POST',
        url: `${Routes.apiUrl()}${Routes.api.produtos}`,
        headers: { Authorization: token },
        body: produto,
        failOnStatusCode: false
      }).then((produtoResponse) => {
        return cy.wrap({ produto: produtoResponse.body, token });
      });
    });
  });
});

Cypress.Commands.add('loginFrontend', ({ email, password }) => {
  cy.visit(Routes.frontend.login);
  cy.get(LoginElements.inputEmail).clear().type(email);
  cy.get(LoginElements.inputSenha).clear().type(password);
  cy.get(LoginElements.botaoEntrar).click();
});

Cypress.Commands.add('criarELogarAdmin', () => {
  const admin = generateUsuarioAdmin();
  cy.criarUsuarioViaApi(admin);
  cy.loginFrontend({ email: admin.email, password: admin.password });
  cy.url().should('include', Routes.frontend.adminHome);
  return cy.wrap(admin);
});

Cypress.Commands.add('criarELogarUsuarioComum', () => {
  const usuario = generateUsuario();
  cy.criarUsuarioViaApi(usuario);
  cy.loginFrontend({ email: usuario.email, password: usuario.password });
  cy.url().should('include', Routes.frontend.home);
  return cy.wrap(usuario);
});