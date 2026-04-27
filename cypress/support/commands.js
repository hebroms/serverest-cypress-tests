Cypress.Commands.add('criarUsuarioViaApi', ({ nome, email, password, administrador = 'false' }) => {
  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/usuarios`,
    body: {
      nome,
      email,
      password,
      administrador
    },
    failOnStatusCode: false
  });
});

Cypress.Commands.add('loginViaApi', ({ email, password }) => {
  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/login`,
    body: {
      email,
      password
    },
    failOnStatusCode: false
  });
});