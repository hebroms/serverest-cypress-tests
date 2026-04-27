class CadastroPage {
  visitar() {
    cy.visit('/cadastrarusuarios');
  }

  preencherFormulario({ nome, email, senha, admin = false }) {
    cy.get('[data-testid="nome"]').clear().type(nome);
    cy.get('[data-testid="email"]').clear().type(email);
    cy.get('[data-testid="password"]').clear().type(senha);

    if (admin) {
      cy.get('[data-testid="checkbox"]').check();
    }
  }

  cadastrar() {
    cy.get('[data-testid="cadastrar"]').click();
  }

  validarMensagemSucesso() {
    cy.contains('Cadastro realizado com sucesso').should('be.visible');
  }

  validarMensagemErroEmailObrigatorio() {
    cy.contains('Email é obrigatório').should('be.visible');
  }
}

export default new CadastroPage();