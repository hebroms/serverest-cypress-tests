import { HomeElements } from '../elements/HomeElements';
import { Routes } from '../support/routes';

class HomePage {
  visitar() {
    cy.visit(Routes.frontend.home);
  }

  validarUsuarioLogado() {
    cy.url().should('not.include', Routes.frontend.login);
    cy.get('body').should('be.visible');
  }

  clicarEmHome() {
    cy.get(HomeElements.botaoHome).click();
    cy.url().should('include', Routes.frontend.home);
  }

  pesquisarProduto(produtoNome) {
    if (produtoNome) {
      cy.get(HomeElements.inputPesquisar).should('be.visible').clear().type(produtoNome);
    } else {
      cy.get(HomeElements.inputPesquisar).should('be.visible').clear();
    }
    cy.get(HomeElements.botaoPesquisar).click();
  }

  validarResultadoBusca() {
    cy.get('h5').first().should('be.visible');
  }

  adicionarProdutoNaLista(produtoNome) {
    this.pesquisarProduto(produtoNome);
    cy.wait(500);
    cy.get(HomeElements.cardProduto)
      .first()
      .find(HomeElements.botaoAdicionarNaLista)
      .click();
  }

  validarListaDeCompras() {
    cy.url().should('include', Routes.frontend.minhaLista);
    cy.contains(HomeElements.tituloListaCompras).should('be.visible');
  }

  acessarCarrinho() {
    cy.get(HomeElements.botaoCarrinho).click();
    cy.url().should('include', Routes.frontend.carrinho);
    cy.contains(HomeElements.mensagemEmConstrucao).should('be.visible');
  }

  adicionarProdutoEChecarLista(produtoNome) {
    this.pesquisarProduto(produtoNome);
    cy.wait(500);
    cy.get(HomeElements.cardProduto)
      .first()
      .find(HomeElements.botaoAdicionarNaLista)
      .click();
    cy.url().should('include', Routes.frontend.minhaLista);
    cy.get(HomeElements.nomeProdutoCarrinho).should('exist');
  }

  limparLista() {
    cy.get(HomeElements.botaoLimparLista).click();
    cy.get(HomeElements.nomeProdutoCarrinho).should('not.exist');
    cy.contains(HomeElements.tituloListaCompras).should('be.visible');
  }

  validarHomeLoja() {
    cy.contains(HomeElements.tituloLoja).should('be.visible');
  }

  validarMenuLoja() {
    cy.get(HomeElements.botaoHome).should('be.visible');
    cy.get(HomeElements.botaoListaCompras).should('be.visible');
    cy.get(HomeElements.botaoCarrinho).should('be.visible');
  }

  validarMenusAdminNaoVisiveis() {
    HomeElements.menusAdmin.forEach((selector) => {
      cy.get(selector).should('not.exist');
    });
  }

  validarMenusAdminVisiveis() {
    HomeElements.menusAdmin.forEach((selector) => {
      cy.get(selector).should('be.visible');
    });
  }

  realizarLogout() {
    cy.get(HomeElements.botaoLogout).click();
    cy.url().should('include', Routes.frontend.login);
  }
}

export default new HomePage();