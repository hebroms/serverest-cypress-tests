import { CadastroElements } from '../elements/CadastroElements';
import { Routes } from '../support/routes';

class CadastroPage {
  visitar() {
    cy.visit(Routes.frontend.cadastroUsuario);
  }

  preencherFormulario(dados) {
    if (dados.nome !== undefined) {
      cy.get(CadastroElements.inputNome).clear().type(dados.nome);
    }
    if (dados.email !== undefined) {
      cy.get(CadastroElements.inputEmail).clear().type(dados.email);
    }
    if (dados.senha !== undefined) {
      cy.get(CadastroElements.inputPassword).clear().type(dados.senha);
    } else if (dados.password !== undefined) {
      cy.get(CadastroElements.inputPassword).clear().type(dados.password);
    }
    if (dados.admin === true) {
      cy.get(CadastroElements.checkboxAdmin).check();
    }
  }

  cadastrar() {
    cy.get(CadastroElements.botaoCadastrar).click();
  }

  validarMensagemSucesso() {
    cy.contains(CadastroElements.mensagemSucesso).should('be.visible');
  }

  validarMensagemErroEmailObrigatorio() {
    cy.contains(CadastroElements.mensagemErroEmailObrigatorio).should('be.visible');
  }
}

export default new CadastroPage();