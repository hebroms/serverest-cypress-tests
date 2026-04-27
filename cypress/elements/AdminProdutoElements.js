import { Messages } from '../support/messages';

export const AdminProdutoElements = {
  inputNome: '[data-testid="nome"]',
  inputPreco: '[data-testid="preco"]',
  inputDescricao: '[data-testid="descricao"]',
  inputQuantidade: '[data-testid="quantity"]',
  botaoCadastrar: '[data-testid="cadastarProdutos"]',
  tabela: 'table',
  headerNome: 'th',
  headerPreco: 'th',
  headerDescricao: 'th',
  headerQuantidade: 'th',
  headerAcoes: 'th',
  linhasTabela: 'tbody tr',
  tituloCadastro: 'Cadastro de Produtos',
  tituloLista: 'Lista dos Produtos',
  headers: {
    nome: Messages.Tabela.produtos.nome,
    preco: Messages.Tabela.produtos.preco,
    descricao: Messages.Tabela.produtos.descricao,
    quantidade: Messages.Tabela.produtos.quantidade,
    acoes: Messages.Tabela.produtos.acoes
  }
};