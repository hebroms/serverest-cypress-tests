class LoginPage {
  visitar() {
    cy.visit('/login');
  }

  login(email, senha) {
    cy.get('[data-testid="email"]').clear().type(email);
    cy.get('[data-testid="senha"]').clear().type(senha);
    cy.get('[data-testid="entrar"]').click();
  }

  validarMensagemErro() {
    cy.contains('Email e/ou senha inválidos').should('be.visible');
  }
}

export default new LoginPage();