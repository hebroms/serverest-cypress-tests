import { Messages } from '../support/messages';

export const CadastroElements = {
  inputNome: '[data-testid="nome"]',
  inputEmail: '[data-testid="email"]',
  inputPassword: '[data-testid="password"]',
  checkboxAdmin: '[data-testid="checkbox"]',
  botaoCadastrar: '[data-testid="cadastrar"]',
  mensagemSucesso: Messages.Usuario.cadastroSucesso,
  mensagemErroEmailObrigatorio: Messages.Usuario.emailObrigatorio
};