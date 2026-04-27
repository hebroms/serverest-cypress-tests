import { LoginElements } from '../elements/LoginElements';
import { Routes } from '../support/routes';

class LoginPage {
  visitar() {
    cy.visit(Routes.frontend.login);
  }

  login(email, senha) {
    cy.get(LoginElements.inputEmail).clear().type(email);
    cy.get(LoginElements.inputSenha).clear().type(senha);
    cy.get(LoginElements.botaoEntrar).click();
  }

  validarMensagemErro() {
    cy.contains(LoginElements.mensagemErro).should('be.visible');
  }
}

export default new LoginPage();