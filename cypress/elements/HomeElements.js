import { Messages } from '../support/messages';

export const HomeElements = {
  botaoHome: '[data-testid="home"]',
  inputPesquisar: '[data-testid="pesquisar"]',
  botaoPesquisar: '[data-testid="botaoPesquisar"]',
  botaoCarrinho: '[data-testid="carrinho"]',
  botaoLogin: '[data-testid="botaoLogin"]',
  botaoListaCompras: '[data-testid="lista-de-compras"]',
  botaoLogout: '[data-testid="logout"]',
  cardProduto: '.card',
  botaoAdicionarNaLista: '[data-testid="adicionarNaLista"]',
  botaoLimparLista: '[data-testid="limparLista"]',
  nomeProdutoCarrinho: '[data-testid="shopping-cart-product-name"]',
  tituloLoja: 'Serverest Store',
  tituloListaCompras: Messages.Store.listaCompras,
  mensagemEmConstrucao: Messages.Store.emConstrucao,
  menusAdmin: [
    '[data-testid="cadastrar-usuarios"]',
    '[data-testid="listar-usuarios"]',
    '[data-testid="cadastrar-produtos"]',
    '[data-testid="listar-produtos"]',
    '[data-testid="link-relatorios"]'
  ]
};