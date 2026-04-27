import { generateUsuario, generateUsuarioAdmin } from '../../factories/usuarioFactory';
import { generateProduto } from '../../factories/produtoFactory';
import AdminPage from '../../pages/AdminPage';
import HomePage from '../../pages/HomePage';
import { Routes } from '../../support/routes';

const TEST_SUITE = 'Cenários Principais';

describe(`${TEST_SUITE}`, () => {
  describe('Fluxo Admin', () => {
    beforeEach(() => {
      cy.criarELogarAdmin().then((admin) => {
        cy.setTestUser(admin.email, admin.password);
      });
    });

    it('[TC033] Login admin redireciona para /admin/home e exibe menus admin', () => {
      AdminPage.validarHomeAdmin();
      AdminPage.validarMenuAdmin();
    });

    it('[TC034] Admin cadastra usuário e valida na listagem', () => {
      const novoUsuario = generateUsuario();

      AdminPage.acessarCadastroUsuario();
      AdminPage.preencherFormularioUsuario(novoUsuario);
      AdminPage.salvarUsuario();

      AdminPage.validarListaUsuarios(novoUsuario.email);
    });

    it('[TC035] Admin cadastra produto e valida na listagem', () => {
      const produto = generateProduto();

      AdminPage.acessarCadastroProduto();
      AdminPage.preencherFormularioProduto(produto);
      AdminPage.salvarProduto();

      AdminPage.validarListaProdutos();
      cy.contains(produto.nome).should('be.visible');
    });
  });

  describe('Fluxo Usuário Comum', () => {
    beforeEach(() => {
      cy.criarELogarUsuarioComum().then((usuario) => {
        cy.setTestUser(usuario.email, usuario.password);
      });
      cy.criarProdutoViaApi();
    });

    it('[TC036] Login usuário comum redireciona para /home e não exibe menus admin', () => {
      cy.url().should('include', Routes.frontend.home);
      HomePage.validarHomeLoja();
      HomePage.validarMenusAdminNaoVisiveis();
    });

    it('[TC037] Usuário comum pesquisa produto e adiciona à lista', () => {
      HomePage.pesquisarProduto();
      HomePage.adicionarProdutoNaLista();
      HomePage.validarListaDeCompras();
    });

    it('[TC038] Usuário comum limpa lista de compras', () => {
      HomePage.adicionarProdutoEChecarLista();
      HomePage.limparLista();
    });
  });
});