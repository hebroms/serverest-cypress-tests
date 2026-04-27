import CadastroPage from '../../pages/CadastroPage';
import LoginPage from '../../pages/LoginPage';
import HomePage from '../../pages/HomePage';

describe('Frontend - Fluxos de usuário ServeRest', () => {
  const senha = 'Teste@123';

  it('deve cadastrar um novo usuário comum com sucesso', () => {
    const usuario = {
      nome: `Usuario Teste ${Date.now()}`,
      email: `usuario.${Date.now()}@teste.com`,
      senha
    };

    CadastroPage.visitar();
    CadastroPage.preencherFormulario(usuario);
    CadastroPage.cadastrar();

    CadastroPage.validarMensagemSucesso();
  });

  it('deve realizar login com usuário válido', () => {
    const usuario = {
      nome: `Usuario Login ${Date.now()}`,
      email: `login.${Date.now()}@teste.com`,
      password: senha,
      administrador: 'false'
    };

    cy.criarUsuarioViaApi(usuario).then((response) => {
      expect(response.status).to.eq(201);
    });

    LoginPage.visitar();
    LoginPage.login(usuario.email, usuario.password);

    HomePage.validarUsuarioLogado();
  });

  it('deve validar erro ao tentar cadastrar usuário sem e-mail', () => {
    CadastroPage.visitar();

    cy.get('[data-testid="nome"]').type('Usuário Sem Email');
    cy.get('[data-testid="password"]').type(senha);
    cy.get('[data-testid="cadastrar"]').click();

    CadastroPage.validarMensagemErroEmailObrigatorio();
  });
});