import { Messages } from '../support/messages';

export const AdminUsuarioElements = {
  inputNome: '[data-testid="nome"]',
  inputEmail: '[data-testid="email"]',
  inputPassword: '[data-testid="password"]',
  checkboxAdmin: '[data-testid="checkbox"]',
  botaoCadastrar: '[data-testid="cadastrarUsuario"]',
  tabela: 'table',
  headerNome: 'th',
  headerEmail: 'th',
  headerSenha: 'th',
  headerAdministrador: 'th',
  headerAcoes: 'th',
  linhasTabela: 'tbody tr',
  botaoExcluir: '[data-testid="delete"]',
  botaoConfirmarExclusao: '.swal2-confirm',
  botaoCancelarExclusao: '.swal2-cancel',
  tituloCadastro: Messages.Usuario.cadastroSucesso,
  tituloLista: 'Lista dos usuários',
  headers: {
    nome: Messages.Tabela.usuarios.nome,
    email: Messages.Tabela.usuarios.email,
    senha: Messages.Tabela.usuarios.senha,
    administrador: Messages.Tabela.usuarios.administrador,
    acoes: Messages.Tabela.usuarios.acoes
  }
};