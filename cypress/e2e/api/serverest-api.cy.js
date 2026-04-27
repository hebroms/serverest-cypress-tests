describe('API - ServeRest', () => {
  const apiUrl = Cypress.env('apiUrl');
  const senha = 'Teste@123';

  it('deve criar um usuário com sucesso', () => {
    const usuario = {
      nome: `API User ${Date.now()}`,
      email: `api.user.${Date.now()}@teste.com`,
      password: senha,
      administrador: 'false'
    };

    cy.request({
      method: 'POST',
      url: `${apiUrl}/usuarios`,
      body: usuario
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('message', 'Cadastro realizado com sucesso');
      expect(response.body).to.have.property('_id');
    });
  });

  it('deve autenticar usuário válido e retornar token', () => {
    const usuario = {
      nome: `Login API ${Date.now()}`,
      email: `login.api.${Date.now()}@teste.com`,
      password: senha,
      administrador: 'false'
    };

    cy.criarUsuarioViaApi(usuario).then((cadastroResponse) => {
      expect(cadastroResponse.status).to.eq(201);

      cy.loginViaApi({
        email: usuario.email,
        password: usuario.password
      }).then((loginResponse) => {
        expect(loginResponse.status).to.eq(200);
        expect(loginResponse.body).to.have.property('message', 'Login realizado com sucesso');
        expect(loginResponse.body).to.have.property('authorization');
        expect(loginResponse.body.authorization).to.include('Bearer');
      });
    });
  });

  it('deve impedir login com senha inválida', () => {
    cy.request({
      method: 'POST',
      url: `${apiUrl}/login`,
      body: {
        email: 'usuario.inexistente@teste.com',
        password: 'senhaErrada'
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body).to.have.property('message', 'Email e/ou senha inválidos');
    });
  });
});