class HomePage {
  validarUsuarioLogado() {
    cy.url().should('not.include', '/login');
    cy.get('body').should('be.visible');
  }

  pesquisarProduto(produto) {
    cy.get('[data-testid="pesquisar"]').clear().type(produto);
    cy.get('[data-testid="botaoPesquisar"]').click();
  }

  validarResultadoBusca(produto) {
    cy.contains(produto).should('be.visible');
  }
}

export default new HomePage();