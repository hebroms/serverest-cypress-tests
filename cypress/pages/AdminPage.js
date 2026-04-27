import { AdminHomeElements } from '../elements/AdminHomeElements';
import { AdminUsuarioElements } from '../elements/AdminUsuarioElements';
import { AdminProdutoElements } from '../elements/AdminProdutoElements';
import { Routes } from '../support/routes';

class AdminPage {
  validarHomeAdmin() {
    cy.contains(AdminHomeElements.bemVindo).should('be.visible');
    cy.contains(AdminHomeElements.subtituloAdmin).should('be.visible');
  }

  validarMenuAdmin() {
    cy.get(AdminHomeElements.botaoHome).should('be.visible');
    cy.get(AdminHomeElements.botaoCadastrarUsuarios).should('be.visible');
    cy.get(AdminHomeElements.botaoListarUsuarios).should('be.visible');
    cy.get(AdminHomeElements.botaoCadastrarProdutos).should('be.visible');
    cy.get(AdminHomeElements.botaoListarProdutos).should('be.visible');
    cy.get(AdminHomeElements.botaoRelatorios).should('be.visible');
    cy.get(AdminHomeElements.botaoLogout).should('be.visible');
  }

  acessarCadastroUsuario() {
    cy.get(AdminHomeElements.botaoCadastrarUsuarios).click();
    cy.url().should('include', Routes.frontend.adminCadastrarUsuario);
    cy.contains(AdminHomeElements.tituloCadastroUsuarios).should('be.visible');
  }

  preencherFormularioUsuario(dados) {
    if (dados.nome !== undefined) {
      cy.get(AdminUsuarioElements.inputNome).type(dados.nome);
    }
    if (dados.email !== undefined) {
      cy.get(AdminUsuarioElements.inputEmail).type(dados.email);
    }
    if (dados.password !== undefined) {
      cy.get(AdminUsuarioElements.inputPassword).type(dados.password);
    }
    if (dados.admin === true) {
      cy.get(AdminUsuarioElements.checkboxAdmin).check();
    }
  }

  salvarUsuario() {
    cy.get(AdminUsuarioElements.botaoCadastrar).click();
  }

  validarListaUsuarios(usuarioEmail) {
    cy.url().should('include', Routes.frontend.adminListarUsuario);
    cy.contains(AdminHomeElements.tituloListaUsuarios).should('be.visible');
    if (usuarioEmail) cy.contains(usuarioEmail).should('be.visible');
  }

  validarColunasTabelaUsuarios() {
    cy.get(AdminUsuarioElements.tabela).should('be.visible');
    cy.contains(AdminUsuarioElements.headerNome, AdminUsuarioElements.headers.nome).should('be.visible');
    cy.contains(AdminUsuarioElements.headerEmail, AdminUsuarioElements.headers.email).should('be.visible');
    cy.contains(AdminUsuarioElements.headerSenha, AdminUsuarioElements.headers.senha).should('be.visible');
    cy.contains(AdminUsuarioElements.headerAdministrador, AdminUsuarioElements.headers.administrador).should('be.visible');
    cy.contains(AdminUsuarioElements.headerAcoes, AdminUsuarioElements.headers.acoes).should('be.visible');
  }

  acessarCadastroProduto() {
    cy.get(AdminHomeElements.botaoCadastrarProdutos).click();
    cy.url().should('include', Routes.frontend.adminCadastrarProduto);
    cy.contains(AdminHomeElements.tituloCadastroProdutos).should('be.visible');
  }

  preencherFormularioProduto(dados) {
    if (dados.nome !== undefined) {
      cy.get(AdminProdutoElements.inputNome).type(dados.nome);
    }
    if (dados.preco !== undefined) {
      cy.get(AdminProdutoElements.inputPreco).type(dados.preco);
    }
    if (dados.descricao !== undefined) {
      cy.get(AdminProdutoElements.inputDescricao).type(dados.descricao);
    }
    if (dados.quantidade !== undefined) {
      cy.get(AdminProdutoElements.inputQuantidade).type(dados.quantidade);
    }
  }

  salvarProduto() {
    cy.get(AdminProdutoElements.botaoCadastrar).click();
  }

  validarListaProdutos() {
    cy.url().should('include', Routes.frontend.adminListarProduto);
    cy.contains(AdminHomeElements.tituloListaProdutos).should('be.visible');
  }

  validarColunasTabelaProdutos() {
    cy.get(AdminProdutoElements.tabela).should('be.visible');
    cy.contains(AdminProdutoElements.headerNome, AdminProdutoElements.headers.nome).should('be.visible');
    cy.contains(AdminProdutoElements.headerPreco, AdminProdutoElements.headers.preco).should('be.visible');
    cy.contains(AdminProdutoElements.headerDescricao, AdminProdutoElements.headers.descricao).should('be.visible');
    cy.contains(AdminProdutoElements.headerQuantidade, AdminProdutoElements.headers.quantidade).should('be.visible');
    cy.contains(AdminProdutoElements.headerAcoes, AdminProdutoElements.headers.acoes).should('be.visible');
  }

  acessarRelatorios() {
    cy.get(AdminHomeElements.botaoRelatorios).click();
    cy.url().should('include', Routes.frontend.adminRelatorios);
    cy.contains(AdminHomeElements.mensagemEmConstrucao).should('be.visible');
  }

  realizarLogout() {
    cy.get(AdminHomeElements.botaoLogout).click();
    cy.url().should('include', Routes.frontend.login);
  }

  acessarListarUsuarios() {
    cy.get(AdminHomeElements.botaoListarUsuarios).click();
    this.validarListaUsuarios();
  }

  acessarListarProdutos() {
    cy.get(AdminHomeElements.botaoListarProdutos).click();
    this.validarListaProdutos();
  }

  excluirUsuario(linha) {
    cy.get(AdminUsuarioElements.linhasTabela)
      .eq(linha || 0)
      .find(AdminUsuarioElements.botaoExcluir)
      .click();
  }

  confirmarExclusao() {
    cy.get(AdminUsuarioElements.botaoConfirmarExclusao).click();
  }

  cancelarExclusao() {
    cy.get(AdminUsuarioElements.botaoCancelarExclusao).click();
  }

  validarUsuarioNaoExcluido(email) {
    cy.contains(email).should('be.visible');
  }

  validarQueNaoPodeExcluirProprioUsuario() {
    cy.get(AdminUsuarioElements.linhasTabela).first().within(() => {
      cy.get(AdminUsuarioElements.botaoExcluir).should('not.exist');
    });
  }
}

export default new AdminPage();