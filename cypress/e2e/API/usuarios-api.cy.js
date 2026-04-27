import { generateUsuario, generateLoginData } from '../../factories/usuarioFactory';
import { Routes } from '../../support/routes';
import { Messages } from '../../support/messages';

const TIPO_TESTE = 'API_USUARIOS';
const TEST_SUITE = 'API - Usuários';

describe(`${TEST_SUITE}`, () => {
  it('[TC027] deve criar um usuário com sucesso', () => {
    const usuario = generateUsuario();
    cy.setTestUser(usuario.email, usuario.password);

    cy.request({
      method: 'POST',
      url: `${Routes.apiUrl()}${Routes.api.usuarios}`,
      body: usuario
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('message', Messages.Api.usuarios.cadastroSucesso);
      expect(response.body).to.have.property('_id');
    });
  });

  it('[TC028] deve autenticar usuário válido e retornar token', () => {
    const usuario = generateUsuario();
    cy.setTestUser(usuario.email, usuario.password);

    cy.criarUsuarioViaApi(usuario).then((cadastroResponse) => {
      expect(cadastroResponse.status).to.eq(201);

      const loginData = generateLoginData({ email: usuario.email, password: usuario.password });
      
      cy.loginViaApi(loginData).then((loginResponse) => {
        expect(loginResponse.status).to.eq(200);
        expect(loginResponse.body).to.have.property('message', Messages.Api.login.sucesso);
        expect(loginResponse.body).to.have.property('authorization');
        expect(loginResponse.body.authorization).to.include('Bearer');
      });
    });
  });

  it('[TC029] deve impedir login com senha inválida', () => {
    const loginData = generateLoginData();
    cy.setTestUser(loginData.email, loginData.password);

    cy.request({
      method: 'POST',
      url: `${Routes.apiUrl()}${Routes.api.login}`,
      body: {
        email: loginData.email,
        password: 'senhaErrada'
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body).to.have.property('message', Messages.Api.login.invalidos);
    });
  });
});