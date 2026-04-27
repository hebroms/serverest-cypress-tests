export const Routes = {
  baseUrl: () => Cypress.env('baseUrl') || 'https://front.serverest.dev',
  apiUrl: () => Cypress.env('apiUrl') || 'https://serverest.dev',

  frontend: {
    home: '/home',
    login: '/login',
    cadastroUsuario: '/cadastrarusuarios',
    minhaLista: '/minhaListaDeProdutos',
    carrinho: '/carrinho',
    adminHome: '/admin/home',
    adminCadastrarUsuario: '/admin/cadastrarusuarios',
    adminListarUsuario: '/admin/listarusuarios',
    adminCadastrarProduto: '/admin/cadastrarprodutos',
    adminListarProduto: '/admin/listarprodutos',
    adminRelatorios: '/admin/relatorios'
  },

  api: {
    usuarios: '/usuarios',
    login: '/login',
    produtos: '/produtos',
    carrinhos: '/carrinhos'
  }
};